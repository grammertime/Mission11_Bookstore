using Bookstore.API.Models; // Ensure this matches your namespace
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// 1. Register the DbContext for Dependency Injection
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("BookstoreConnection")));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowBookstoreApp",
        policy =>
        {
            // We allow your local React app for now. 
            // We will add your Azure Static Web App URL to this list later.
            policy.WithOrigins("http://localhost:5173") 
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseHttpsRedirection();

// 3. Enable CORS (Must be BEFORE Authorization and MapControllers)
app.UseCors("AllowViteApp");

app.UseCors("AllowBookstoreApp");

app.UseAuthorization();

app.MapControllers();

app.Run();