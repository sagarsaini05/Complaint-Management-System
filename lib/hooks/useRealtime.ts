import { useEffect, useRef } from "react";
import { 
  collection, 
  query, 
  onSnapshot, 
  QueryConstraint,
  DocumentData
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export const useRealtime = <T = DocumentData>(
  collectionName: string,
  constraints: QueryConstraint[],
  onUpdate: (data: T[]) => void,
  onError?: (error: Error) => void
) => {
  const onUpdateRef = useRef(onUpdate);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onUpdateRef.current = onUpdate;
    onErrorRef.current = onError;
  }, [onUpdate, onError]);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    // Defers the actual connection to bypass React 18 Strict Mode synchronous double-mount crash.
    const timeoutId = setTimeout(() => {
      const q = query(collection(db, collectionName), ...constraints);
      
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          })) as T[];
          onUpdateRef.current(data);
        },
        (error) => {
          console.error(`Error in realtime listener for ${collectionName}:`, error);
          if (onErrorRef.current) onErrorRef.current(error);
        }
      );
    }, 10); // 10ms is enough to let React finish its Strict Mode unmount cycle

    return () => {
      clearTimeout(timeoutId);
      if (unsubscribe) unsubscribe();
    };
  }, [collectionName, constraints]);
};
