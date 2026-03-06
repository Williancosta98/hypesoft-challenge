using MongoDB.Driver;
using Hypesoft.Domain.Repositories;
using Hypesoft.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// 1. Configuração do MongoDB (Apenas esta é necessária)
var mongoConnectionString = "mongodb://admin:password@localhost:27017";
builder.Services.AddSingleton<IMongoClient>(new MongoClient(mongoConnectionString));

// 2. Registro do Repositório
builder.Services.AddScoped<IProductRepository, ProductRepository>();

builder.Services.AddControllers();
builder.Services.AddOpenApi();

// 3. CORS para o React
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AllowAll");
// app.UseHttpsRedirection(); // Mantenha comentado para testes locais

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapControllers();
app.Run();