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

        // Inject the DbContext
        public BooksController(BookstoreContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetBooks(int pageNum = 1, int pageSize = 5, bool sortByTitle = false)
        {
            // 1. Stage the query
            var query = _context.Books.AsQueryable();

            // 2. Apply Sorting dynamically at the database level
            if (sortByTitle)
            {
                query = query.OrderBy(b => b.Title);
            }

            // 3. Count total records BEFORE applying pagination limits.
            // The frontend needs this number to calculate how many page buttons to render.
            var totalCount = await query.CountAsync();

            // 4. Apply Pagination and EXECUTE the query against SQLite
            var books = await query
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            // 5. Return a structured payload
            return Ok(new
            {
                Books = books,
                TotalCount = totalCount
            });
        }
    }
}