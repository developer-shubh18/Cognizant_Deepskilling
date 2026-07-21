namespace EngineeringConcepts.DesignPatterns.Exercise7_Observer;

/*
 * Observer Pattern
 * -----------------
 * Defines a one-to-many dependency between objects so that when one
 * object (the "subject") changes state, all its dependents ("observers")
 * are notified automatically - here, notifying multiple client apps
 * whenever a stock price changes.
 */

public interface IObserver
{
    void Update(string symbol, decimal price);
}

public interface IStock
{
    void RegisterObserver(IObserver observer);
    void DeregisterObserver(IObserver observer);
    void NotifyObservers();
}
