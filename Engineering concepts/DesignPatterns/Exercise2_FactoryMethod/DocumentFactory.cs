namespace EngineeringConcepts.DesignPatterns.Exercise2_FactoryMethod;

public abstract class DocumentFactory
{
    // The Factory Method - subclasses decide which IDocument to create.
    public abstract IDocument CreateDocument();
}

public class WordDocumentFactory : DocumentFactory
{
    public override IDocument CreateDocument() => new WordDocument();
}

public class PdfDocumentFactory : DocumentFactory
{
    public override IDocument CreateDocument() => new PdfDocument();
}

public class ExcelDocumentFactory : DocumentFactory
{
    public override IDocument CreateDocument() => new ExcelDocument();
}
