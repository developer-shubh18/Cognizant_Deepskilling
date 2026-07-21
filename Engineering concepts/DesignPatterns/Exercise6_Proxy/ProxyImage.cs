namespace EngineeringConcepts.DesignPatterns.Exercise6_Proxy;

public class ProxyImage : IImage
{
    private readonly string _fileName;
    private RealImage? _realImage; // not loaded until first Display() call

    public ProxyImage(string fileName) => _fileName = fileName;

    public void Display()
    {
        // Lazy initialization: only load from the "remote server" the
        // first time Display() is called.
        if (_realImage is null)
        {
            _realImage = new RealImage(_fileName);
        }
        else
        {
            Console.WriteLine($"  [ProxyImage] Using cached image for \"{_fileName}\" (no reload).");
        }

        _realImage.Display();
    }
}
