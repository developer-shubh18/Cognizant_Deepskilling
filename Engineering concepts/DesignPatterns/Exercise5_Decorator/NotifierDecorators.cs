namespace EngineeringConcepts.DesignPatterns.Exercise5_Decorator;

// Abstract decorator: implements INotifier and wraps another INotifier.
public abstract class NotifierDecorator : INotifier
{
    private readonly INotifier _wrapped;

    protected NotifierDecorator(INotifier wrapped) => _wrapped = wrapped;

    public virtual void Send(string message) => _wrapped.Send(message);
}

public class SmsNotifierDecorator : NotifierDecorator
{
    public SmsNotifierDecorator(INotifier wrapped) : base(wrapped) { }

    public override void Send(string message)
    {
        base.Send(message); // forward to the wrapped notifier(s)
        Console.WriteLine($"  [SMS] {message}");
    }
}

public class SlackNotifierDecorator : NotifierDecorator
{
    public SlackNotifierDecorator(INotifier wrapped) : base(wrapped) { }

    public override void Send(string message)
    {
        base.Send(message);
        Console.WriteLine($"  [Slack] {message}");
    }
}
