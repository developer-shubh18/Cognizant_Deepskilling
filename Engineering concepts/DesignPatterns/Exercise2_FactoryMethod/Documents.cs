namespace EngineeringConcepts.DesignPatterns.Exercise2_FactoryMethod;

/*
 * Factory Method Pattern
 * -----------------------
 * Defines an abstract "creator" with a method for creating an object,
 * but lets subclasses decide which concrete class to instantiate.
 * Useful when a system needs to create different related types of
 * objects (here: different document formats) without the calling code
 * needing to know the concrete class being created.
 */

public interface IDocument
{
    string Open();
}

public class WordDocument : IDocument
{
    public string Open() => "Opening a Word (.docx) document.";
}

public class PdfDocument : IDocument
{
    public string Open() => "Opening a PDF (.pdf) document.";
}

public class ExcelDocument : IDocument
{
    public string Open() => "Opening an Excel (.xlsx) document.";
}
