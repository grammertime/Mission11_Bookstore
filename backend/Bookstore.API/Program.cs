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
            policy.WithOrigins(
                "http://localhost:5173", 
                "https://lemon-plant-016ae271e.7.azurestaticapps.net"
            )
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