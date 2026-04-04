using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace Bookstore.API.Models;

public partial class BookstoreContext : DbContext
{
    public BookstoreContext()
    {
    }

    public BookstoreContext(DbContextOptions<BookstoreContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Book> Books { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Seed a foundational dataset. 
            // You will use your new Admin React UI to add the rest later.
            modelBuilder.Entity<Book>().HasData(
                new Book { BookId = 1, Title = "Les Miserables", Author = "Victor Hugo", Publisher = "Signet", Isbn = "978-0451419439", Classification = "Fiction", Category = "Classic", PageCount = 1488, Price = 9.95 },
                new Book { BookId = 2, Title = "Deep Work", Author = "Cal Newport", Publisher = "Grand Central Publishing", Isbn = "978-1455586691", Classification = "Non-Fiction", Category = "Self-Help", PageCount = 304, Price = 14.99 },
                new Book { BookId = 3, Title = "The Great Train Robbery", Author = "Michael Crichton", Publisher = "Vintage", Isbn = "978-0804171281", Classification = "Fiction", Category = "Historical", PageCount = 288, Price = 15.95 }
            );
        }
    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
