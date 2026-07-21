namespace EngineeringConcepts.DesignPatterns.Exercise7_Observer;

public class MobileApp : IObserver
{
    public void Update(string symbol, decimal price) =>
        Console.WriteLine($"  [MobileApp] Price alert: {symbol} is now {price:C}.");
}

public class WebApp : IObserver
{
    public void Update(string symbol, decimal price) =>
        Console.WriteLine($"  [WebApp] Dashboard updated: {symbol} = {price:C}.");
}
