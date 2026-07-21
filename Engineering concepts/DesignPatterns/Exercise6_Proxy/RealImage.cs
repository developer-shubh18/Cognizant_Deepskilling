namespace EngineeringConcepts.DesignPatterns.Exercise6_Proxy;

/*
 * Proxy Pattern
 * --------------
 * Provides a surrogate/placeholder for another object to control access
 * to it - here, adding lazy initialization (don't load the image from
 * the "remote server" until it's actually displayed) and caching (don't
 * reload it if it's already been loaded once).
 */

public interface IImage
{
    void Display();
}

public class RealImage : IImage
{
    private readonly string _fileName;

    public RealImage(string fileName)
    {
        _fileName = fileName;
        LoadFromRemoteServer();
    }

    private void LoadFromRemoteServer() =>
        Console.WriteLine($"  [RealImage] Loading \"{_fileName}\" from remote server...");

    public void Display() =>
        Console.WriteLine($"  [RealImage] Displaying \"{_fileName}\".");
}
