namespace EngineeringConcepts.DesignPatterns.Exercise11_DependencyInjection;

public class CustomerService
{
    private readonly ICustomerRepository _customerRepository;

    // Constructor injection: the dependency is supplied from the outside,
    // rather than CustomerService constructing its own CustomerRepositoryImpl.
    public CustomerService(ICustomerRepository customerRepository)
    {
        _customerRepository = customerRepository;
    }

    public Customer? GetCustomer(int id) => _customerRepository.FindCustomerById(id);
}

// A fake repository, included to demonstrate WHY dependency injection is
// useful: CustomerService doesn't need to change at all to use this
// instead of CustomerRepositoryImpl (e.g. for unit testing).
public class FakeCustomerRepository : ICustomerRepository
{
    public Customer? FindCustomerById(int id) => new Customer { Id = id, Name = "Test Customer" };
}
