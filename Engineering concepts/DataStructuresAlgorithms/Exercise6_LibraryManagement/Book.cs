namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise6_LibraryManagement;

public class Book
{
    public int BookId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;

    public override string ToString() => $"[{BookId}] \"{Title}\" by {Author}";
}
