namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise7_FinancialForecasting;

public static class Demo
{
    public static void Run()
    {
        Console.WriteLine("== Exercise 7: Financial Forecasting ==");

        decimal presentValue = 100000m;
        double growthRate = 0.08; // 8% annual growth
        int years = 10;

        decimal recursiveResult = FinancialForecaster.PredictFutureValue(presentValue, growthRate, years);
        decimal memoizedResult = FinancialForecaster.Memoized.PredictFutureValue(presentValue, growthRate, years);
        decimal iterativeResult = FinancialForecaster.PredictFutureValueIterative(presentValue, growthRate, years);

        Console.WriteLine($"Present value: {presentValue:C}, growth rate: {growthRate:P0}, years: {years}");
        Console.WriteLine($"Recursive result:  {recursiveResult:C}");
        Console.WriteLine($"Memoized result:   {memoizedResult:C}");
        Console.WriteLine($"Iterative result:  {iterativeResult:C}");

        Console.WriteLine("""

            Analysis:
              Time complexity: O(n) where n = years - one recursive call
              per year of growth.
              Space complexity: O(n) - each recursive call adds a frame
              to the call stack until the base case (years == 0) is hit.

              Optimizing the recursive solution:
                - Memoization: cache results for previously-computed
                  inputs so repeated calls with the same parameters
                  return instantly instead of recomputing (shown above).
                - Convert to iteration (tail-recursion elimination done
                  manually): the iterative version computes the same
                  result in O(n) time but O(1) space, and has no risk of
                  a stack overflow for very large `years` - generally the
                  preferred approach for a simple linear recurrence like
                  this one.
                - Closed-form formula: compound growth has a direct
                  formula, FV = PV * (1 + r)^years, computable in O(log n)
                  time using fast exponentiation (or O(1) via Math.Pow),
                  avoiding recursion/iteration altogether when the
                  recurrence has an algebraic closed form.
            """);
        Console.WriteLine();
    }
}
