namespace EngineeringConcepts.DesignPatterns.Exercise2_FactoryMethod;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Design Patterns Exercise 2: Factory Method Pattern ==");

        DocumentFactory[] factories =
        {
            new WordDocumentFactory(),
            new PdfDocumentFactory(),
            new ExcelDocumentFactory()
        };

        foreach (var factory in factories)
        {
            IDocument document = factory.CreateDocument();
            Console.WriteLine("  " + document.Open());
        }

        Console.WriteLine();
    }
}
