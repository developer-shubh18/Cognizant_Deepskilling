namespace EngineeringConcepts.DesignPatterns.Exercise8_Strategy;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 8: Strategy Pattern ==");

        var context = new PaymentContext(new CreditCardPayment("4111111111111234"));
        context.ExecutePayment(120.00m);

        // Switch strategy at runtime, no conditional logic needed at the call site
        context.SetStrategy(new PayPalPayment("shubh@example.com"));
        context.ExecutePayment(45.50m);

        Console.WriteLine();
    }
}
