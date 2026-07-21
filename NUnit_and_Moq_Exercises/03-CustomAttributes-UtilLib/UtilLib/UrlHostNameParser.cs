using System;

namespace UtilLib
{
    public class UrlHostNameParser
    {
        // Parses the host name out of a URL.
        // Two execution paths:
        //  1) protocol is http/https -> returns the host name
        //  2) any other protocol     -> throws FormatException
        public string ParseHostName(string url)
        {
            string protocol = url.Split(':')[0];

            if (protocol.Equals("http") || protocol.Equals("https"))
            {
                string hostName = url.Split(':')[1].Substring(2).Split('/')[0];

                return hostName;
            }
            else
            {
                throw new FormatException("Url is not in correct format");
            }
        }
    }
}
