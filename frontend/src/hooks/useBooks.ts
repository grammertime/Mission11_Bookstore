import { useState, useEffect } from "react";
import type { Book, BookResponse } from "../types/Book";

export const useBooks = (
  pageNum: number = 1,
  pageSize: number = 5,
  sortByTitle: boolean = false,
) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // We use an AbortController to cancel the fetch if the component unmounts
    // or if the user clicks pagination buttons too fast (preventing race conditions).
    const controller = new AbortController();

    const fetchBooks = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // REPLACE <YOUR_API_PORT> WITH YOUR ACTUAL .NET PORT (e.g., 5000, 5001, 7123)
        const url = `http://localhost:5163/api/books?pageNum=${pageNum}&pageSize=${pageSize}&sortByTitle=${sortByTitle}`;

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: BookResponse = await response.json();
        setBooks(data.books);
        setTotalCount(data.totalCount);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          // Ignore abort errors, they are intentional
          return;
        }
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();

    // Cleanup function to abort the fetch
    return () => controller.abort();
  }, [pageNum, pageSize, sortByTitle]);

  return { books, totalCount, isLoading, error };
};
