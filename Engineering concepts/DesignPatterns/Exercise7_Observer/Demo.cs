namespace EngineeringConcepts.DesignPatterns.Exercise7_Observer;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 7: Observer Pattern ==");

        var stockMarket = new StockMarket();
        var mobileApp = new MobileApp();
        var webApp = new WebApp();

        stockMarket.RegisterObserver(mobileApp);
        stockMarket.RegisterObserver(webApp);

        Console.WriteLine("Price change #1:");
        stockMarket.SetPrice("AAPL", 227.50m);

        stockMarket.DeregisterObserver(webApp);

        Console.WriteLine("\nPrice change #2 (WebApp deregistered):");
        stockMarket.SetPrice("AAPL", 229.10m);

        Console.WriteLine();
    }
}
