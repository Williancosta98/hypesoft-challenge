using Hypesoft.Domain.Entities;
using Hypesoft.Domain.Repositories;
using MongoDB.Driver; // Necessário para o .Find e .DeleteOne

namespace Hypesoft.Infrastructure.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly IMongoCollection<Product> _products;

    public ProductRepository(IMongoClient mongoClient)
    {
        var database = mongoClient.GetDatabase("HypesoftDB");
        _products = database.GetCollection<Product>("products_v3");
    }

    public async Task<IEnumerable<Product>> GetAllAsync() =>
        await _products.Find(_ => true).ToListAsync();

    public async Task<Product?> GetByIdAsync(Guid id) =>
        await _products.Find(p => p.Id == id).FirstOrDefaultAsync();

    public async Task AddAsync(Product product) =>
        await _products.InsertOneAsync(product);

    public async Task DeleteAsync(Guid id) =>
        await _products.DeleteOneAsync(p => p.Id == id);
}