using Bookstore.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Bookstore.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BooksController : ControllerBase
    {
        private readonly BookstoreContext _context;

        public BooksController(BookstoreContext context)
        {
            _context = context;
        }

        // NEW ENDPOINT: Dynamically fetch distinct categories for the frontend sidebar
        [HttpGet("categories")]
        public async Task<IActionResult> GetCategories()
        {
            var categories = await _context.Books
                .Select(b => b.Category)
                .Distinct()
                .OrderBy(c => c)
                .ToListAsync();

            return Ok(categories);
        }

        // UPDATED ENDPOINT: Added category parameter
        [HttpGet]
        public async Task<IActionResult> GetBooks(string? category = null, int pageNum = 1, int pageSize = 5, bool sortByTitle = false)
        {
            var query = _context.Books.AsQueryable();

            // 1. Apply Category Filter BEFORE counting or paginating
            if (!string.IsNullOrWhiteSpace(category))
            {
                query = query.Where(b => b.Category == category);
            }

            // 2. Apply Sorting
            if (sortByTitle)
            {
                query = query.OrderBy(b => b.Title);
            }

            // 3. Count total records of the FILTERED dataset
            var totalCount = await query.CountAsync();

            // 4. Apply Pagination to the filtered dataset
            var books = await query
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return Ok(new
            {
                Books = books,
                TotalCount = totalCount
            });
        }

        // POST: api/books (Create)
        [HttpPost]
        public async Task<IActionResult> CreateBook([FromBody] Book book)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Force the ID to 0 so the database auto-increments it securely. 
            book.BookId = 0; 

            _context.Books.Add(book);
            await _context.SaveChangesAsync();

            // Returns a 200 OK with the newly created book (including its new DB-assigned ID)
            return Ok(book);
        }

        // PUT: api/books/{id} (Update)
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBook(int id, [FromBody] Book book)
        {
            // Fail fast if the route ID doesn't match the payload ID
            if (id != book.BookId)
            {
                return BadRequest("ID mismatch in payload and route parameters.");
            }

            _context.Entry(book).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Books.Any(e => e.BookId == id))
                {
                    return NotFound($"Book with ID {id} not found.");
                }
                else
                {
                    throw; // Re-throw if it's a genuine concurrency crash
                }
            }

            // Returns 204 No Content on successful update
            return NoContent();
        }

        // DELETE: api/books/{id} (Delete)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null)
            {
                return NotFound($"Book with ID {id} not found.");
            }

            _context.Books.Remove(book);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}