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
    }
}