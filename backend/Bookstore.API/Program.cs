using Bookstore.API.Models; // Ensure this matches your namespace
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// 1. Register the DbContext for Dependency Injection
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("BookstoreConnection")));

// 2. Configure a STRICT CORS Policy for the Vite frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowViteApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173") // No wildcards. Strict URL only.
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseHttpsRedirection();

// 3. Enable CORS (Must be BEFORE Authorization and MapControllers)
app.UseCors("AllowViteApp");

app.UseAuthorization();

app.MapControllers();

app.Run();