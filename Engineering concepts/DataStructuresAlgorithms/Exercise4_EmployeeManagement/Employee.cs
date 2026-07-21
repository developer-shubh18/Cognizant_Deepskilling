namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise4_EmployeeManagement;

public class Employee
{
    public int EmployeeId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public decimal Salary { get; set; }

    public override string ToString() => $"[{EmployeeId}] {Name} - {Position} - {Salary:C}";
}
