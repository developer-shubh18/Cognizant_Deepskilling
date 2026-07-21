namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise5_TaskManagement;

// Named TaskItem (not Task) to avoid clashing with System.Threading.Tasks.Task
public class TaskItem
{
    public int TaskId { get; set; }
    public string TaskName { get; set; } = string.Empty;
    public string Status { get; set; } = "Pending";

    public override string ToString() => $"[{TaskId}] {TaskName} - {Status}";
}
