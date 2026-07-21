namespace EngineeringConcepts.DesignPatterns.Exercise11_DependencyInjection;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 11: Dependency Injection ==");

        // Real repository injected into the service
        var realService = new CustomerService(new CustomerRepositoryImpl());
        var customer = realService.GetCustomer(1);
        Console.WriteLine($"Real repository -> Customer 1: {customer?.Name ?? "not found"}");

        // Swap in a fake repository - CustomerService's code is unchanged.
        var testService = new CustomerService(new FakeCustomerRepository());
        var testCustomer = testService.GetCustomer(99);
        Console.WriteLine($"Fake repository (for testing) -> Customer 99: {testCustomer?.Name ?? "not found"}");

        Console.WriteLine();
    }
}
