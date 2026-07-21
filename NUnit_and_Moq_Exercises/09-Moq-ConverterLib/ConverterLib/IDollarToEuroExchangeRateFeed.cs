namespace CurrencyConverterApp
{
    // This external dependency was referenced by the original hands-on but its
    // source (CurrencyConverterApp.zip) was not provided alongside ConverterLib.
    // Recreated here as a minimal interface so ConverterLib compiles and its
    // real usage - GetActualUSDollarValue() - can be mocked with Moq in tests.
    public interface IDollarToEuroExchangeRateFeed
    {
        double GetActualUSDollarValue();
    }
}
