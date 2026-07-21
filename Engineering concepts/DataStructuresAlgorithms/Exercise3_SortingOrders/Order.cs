namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise3_SortingOrders;

public class Order
{
    public int OrderId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public decimal TotalPrice { get; set; }

    public override string ToString() => $"Order #{OrderId} - {CustomerName} - {TotalPrice:C}";
}
