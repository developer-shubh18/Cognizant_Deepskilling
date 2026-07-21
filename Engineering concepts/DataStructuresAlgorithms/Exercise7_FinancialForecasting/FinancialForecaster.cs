namespace EngineeringConcepts.DataStructuresAlgorithms.Exercise7_FinancialForecasting;

/*
 * Recursion: a function that solves a problem by calling itself on a
 * smaller version of the same problem, until it reaches a "base case"
 * that can be answered directly without further recursion. It simplifies
 * problems that have a naturally repeating/self-similar structure (like
 * compounding growth over years), at the cost of some call-stack
 * overhead compared to an equivalent iterative loop.
 */

public static class FinancialForecaster
{
    /// <summary>
    /// Recursively predicts the future value of an investment after
    /// <paramref name="years"/> years, compounding <paramref name="growthRate"/>
    /// (e.g. 0.08 for 8%) once per year.
    ///
    /// Recurrence: FV(years) = FV(years - 1) * (1 + growthRate)
    /// Base case:  FV(0) = presentValue
    ///
    /// Time complexity: O(n) where n = years (one recursive call per year).
    /// Space complexity: O(n) due to the call stack (n stack frames deep).
    /// </summary>
    public static decimal PredictFutureValue(decimal presentValue, double growthRate, int years)
    {
        if (years <= 0)
            return presentValue; // base case

        return PredictFutureValue(presentValue, growthRate, years - 1) * (1 + (decimal)growthRate);
    }

    /// <summary>
    /// Optimized version using memoization (caching already-computed years)
    /// to avoid recomputation when the same (years) is requested repeatedly
    /// across multiple calls. Still O(n) per unique input, but O(1) for a
    /// repeated request.
    /// </summary>
    public static class Memoized
    {
        private static readonly Dictionary<(decimal, double, int), decimal> Cache = new();

        public static decimal PredictFutureValue(decimal presentValue, double growthRate, int years)
        {
            var key = (presentValue, growthRate, years);
            if (Cache.TryGetValue(key, out var cached))
                return cached;

            decimal result = years <= 0
                ? presentValue
                : PredictFutureValue(presentValue, growthRate, years - 1) * (1 + (decimal)growthRate);

            Cache[key] = result;
            return result;
        }
    }

    /// <summary>
    /// Equivalent ITERATIVE version, for comparison. Same O(n) time, but
    /// O(1) space (no growing call stack), and avoids any risk of a
    /// StackOverflowException for very large `years`.
    /// </summary>
    public static decimal PredictFutureValueIterative(decimal presentValue, double growthRate, int years)
    {
        decimal value = presentValue;
        for (int i = 0; i < years; i++)
            value *= (1 + (decimal)growthRate);

        return value;
    }
}
