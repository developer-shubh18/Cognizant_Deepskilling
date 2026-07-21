using System;

namespace LeapYearCalculatorLib
{
    public class LeapYearCalculator
    {
        // Returns 1 if year is a leap year, 0 if not, -1 if year is outside
        // the valid range 1753-9999 (inclusive).
        public int IsLeapYear(int year)
        {
            int output;

            if (year < 1753 || year > 9999)
            {
                return -1;
            }

            if (((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0))
                output = 1;
            else
                output = 0;

            return output;
        }
    }
}
