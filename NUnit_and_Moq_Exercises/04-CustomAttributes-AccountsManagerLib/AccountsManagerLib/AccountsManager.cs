using System;

namespace AccountsManagerLib
{
    public class AccountsManager
    {
        // Valid credentials:
        //   user_11 / secret@user11
        //   user_22 / secret@user22
        public string ValidateUser(string userId, string password)
        {
            string outputMsg;

            if (string.IsNullOrEmpty(userId) || string.IsNullOrEmpty(password))
            {
                throw new FormatException("Both user id and password are mandatory");
            }

            if ((userId.Equals("user_11") && password.Equals("secret@user11")) ||
                (userId.Equals("user_22") && password.Equals("secret@user22")))
            {
                outputMsg = string.Format("Welcome {0}!!!", userId);
            }
            else
            {
                outputMsg = "Invalid user id/password";
            }

            return outputMsg;
        }
    }
}
