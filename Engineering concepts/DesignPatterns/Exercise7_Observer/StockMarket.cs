namespace EngineeringConcepts.DesignPatterns.Exercise7_Observer;

public class StockMarket : IStock
{
    private readonly List<IObserver> _observers = new();
    private string _symbol = string.Empty;
    private decimal _price;

    public void RegisterObserver(IObserver observer) => _observers.Add(observer);

    public void DeregisterObserver(IObserver observer) => _observers.Remove(observer);

    public void NotifyObservers()
    {
        foreach (var observer in _observers)
            observer.Update(_symbol, _price);
    }

    /// <summary>Simulates a price change and notifies all registered observers.</summary>
    public void SetPrice(string symbol, decimal price)
    {
        _symbol = symbol;
        _price = price;
        NotifyObservers();
    }
}
