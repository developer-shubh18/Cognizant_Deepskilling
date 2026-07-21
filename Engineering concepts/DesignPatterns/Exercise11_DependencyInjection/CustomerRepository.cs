namespace EngineeringConcepts.DesignPatterns.Exercise11_DependencyInjection;

/*
 * Dependency Injection
 * ----------------------
 * Instead of a class creating its own dependencies internally (tight
 * coupling), the dependencies are "injected" from the outside - here,
 * via the constructor. This makes it easy to swap implementations
 * (e.g. a real repository vs. a fake one for testing) without changing
 * the dependent class's code.
 */

public class Customer
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

public interface ICustomerRepository
{
    Customer? FindCustomerById(int id);
}

public class CustomerRepositoryImpl : ICustomerRepository
{
    // Simulated data store
    private readonly Dictionary<int, Customer> _customers = new()
    {
        [1] = new Customer { Id = 1, Name = "Alice" },
        [2] = new Customer { Id = 2, Name = "Bob" }
    };

    public Customer? FindCustomerById(int id) =>
        _customers.TryGetValue(id, out var customer) ? customer : null;
}
