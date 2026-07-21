# NUnit & Moq Exercises (Cognizant Deepskilling)

> Owner: Shubham Kumar

Solutions to the hands-on exercises from `Deepskilling/NUnit and Moq/`. Each
folder is a self-contained pair of SDK-style .NET projects: `<Lib>` (the
source/class library under test) and `<Lib>.Tests` (the NUnit test project).

All test projects target **net8.0** and use **NUnit 4**, **NUnit3TestAdapter**,
and **Moq** where needed. Open any `<Lib>.Tests` folder's `.csproj` in Visual
Studio / VS Code, or run from the Tests folder:

```
dotnet test
```

## Exercises

| # | Folder | Source doc | Focus |
|---|--------|-------------|-------|
| 1 | `01-TestFixture-SetUp-TearDown-CalcLibrary` | 1. NUnit-Handson | TestFixture, SetUp, TearDown, TestCase, Assert.That |
| 2 | `02-Parameterized-Void-Exception-CalcLibrary` | 2. NUnit-Handson | Parameterized tests, void methods, exceptions |
| 3 | `03-CustomAttributes-UtilLib` | 3. NUnit-Handson | Custom attributes, OneTimeSetUp, FormatException |
| 4 | `04-CustomAttributes-AccountsManagerLib` | 4. NUnit-Handson | Login validation, success/failure/exception paths |
| 5 | `05-CollectionAssert-CollectionsLib` | 5. NUnit-Handson | CollectionAssert, classic vs constraint model |
| 6 | `06-TestCaseSource-FourSeasonsLib` | 6. NUnit-Handson | TestCaseSource (straightforward + TestCaseData) |
| 7 | `07-Parameterized-LeapYearCalculatorLib` | 7. NUnit-Handson | Parameterized leap year logic |
| 8 | `08-Exceptions-UserManagerLib` | 8. NUnit-Handson | NullReferenceException, FormatException, happy path |
| 9 | `09-Moq-ConverterLib` | 9. NUnit-Handson | Moq to isolate USDToEuro from an external rate feed |
| 10 | `10-Moq-MailSender-CustomerCommLib` | 1. Moq-Handson (Task 1) | Mocking IMailSender so no real email is sent |
| 11 | `11-Moq-DirectoryExplorer-MagicFilesLib` | 1. Moq-Handson (Task 2) | Mocking the file system via IDirectoryExplorer |
| 12 | `12-Moq-PlayerManager-PlayersManagerLib` | 1. Moq-Handson (Task 3) | Mocking database access via IPlayerMapper |

## Notes on the original source projects

- **Exercise 4 (AccountsManagerLib):** the provided source throws
  `FormatException` for a missing user id/password, even though the hands-on
  description mentions `ArgumentException`. Tests assert the actual behavior
  of the given source code.
- **Exercise 9 (ConverterLib):** the original hands-on referenced an external
  `CurrencyConverterApp.zip` (for `IDollarToEuroExchangeRateFeed`) that wasn't
  included alongside `ConverterLib.zip`. A minimal version of that interface
  was recreated here so the project compiles and can be mocked.
- **Exercise 5 (CollectionsLib):** `Equals`/`GetHashCode` were overridden on
  `Employee` (keyed by `EmpId`) per the hint, to make `CollectionAssert.AllItemsAreUnique`
  / `Is.Unique` meaningful.
- **Exercise 12 (PlayersManagerLib):** `PlayerMapper` (the real DB-hitting
  class) is included so the project compiles, but it's never invoked in
  tests — `IPlayerMapper` is mocked throughout.

None of these projects were built/run here (no .NET SDK or network access in
this environment) — restore and run `dotnet test` locally to verify.
