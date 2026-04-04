import { useState, useEffect } from "react";
import type { Book, BookResponse } from "../types/Book";

export const useBooks = (
  category: string = "",
  pageNum: number = 1,
  pageSize: number = 5,
  sortByTitle: boolean = false,
) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch Categories once on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `https://bookstore-api-gfawson-b2duf7dfcscbh2g4.centralus-01.azurewebsites.net/api/books/categories`,
        );
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Books whenever parameters change
  useEffect(() => {
    const controller = new AbortController();

    const fetchBooks = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Build the URL dynamically. If category exists, append it.
        let url = `https://bookstore-api-gfawson-b2duf7dfcscbh2g4.centralus-01.azurewebsites.net/api/books?pageNum=${pageNum}&pageSize=${pageSize}&sortByTitle=${sortByTitle}`;
        if (category) {
          url += `&category=${encodeURIComponent(category)}`;
        }

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const data: BookResponse = await response.json();
        setBooks(data.books);
        setTotalCount(data.totalCount);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
    return () => controller.abort();
  }, [category, pageNum, pageSize, sortByTitle]);

  return { books, totalCount, categories, isLoading, error };
};
