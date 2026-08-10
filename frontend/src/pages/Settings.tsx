import { auth } from "../api/firebase";
import { useEffect, useState } from "react";
import { updateProfile,sendPasswordResetEmail,updatePassword } from "firebase/auth";
import { useTranslation } from "react-i18next";


export default function Settings() {

    const [user, setUser] = useState(auth.currentUser);
    const { t, i18n } = useTranslation();
    const [editing, setEditing] = useState(false);
    console.log(i18n);
console.log(typeof i18n.changeLanguage);
    const [ language, setLanguage] = useState(i18n.language);

const [defaultEnvironment, setDefaultEnvironment] = useState(
  localStorage.getItem("defaultEnvironment") || "Development"
);

const [emailNotifications, setEmailNotifications] = useState(
  localStorage.getItem("emailNotifications") !== "false"
);

const [securityAlerts, setSecurityAlerts] = useState(
  localStorage.getItem("securityAlerts") !== "false"
);

const [weeklyReports, setWeeklyReports] = useState(
  localStorage.getItem("weeklyReports") === "true"
);

const [name, setName] = useState(
  auth.currentUser?.displayName || ""
);

useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((currentUser) => {
    setUser(currentUser);

    if (currentUser?.displayName) {
      setName(currentUser.displayName);
    }
  });

  return unsubscribe;
}, []);


const handleSaveAllChanges = () => {
  localStorage.setItem("defaultEnvironment", defaultEnvironment);
  localStorage.setItem("emailNotifications", String(emailNotifications));
  localStorage.setItem("securityAlerts", String(securityAlerts));
  localStorage.setItem("weeklyReports", String(weeklyReports));

  i18n.changeLanguage(language);
  localStorage.setItem("language", language);

  alert("All changes saved successfully!");
};

  return (
    <div className="max-w-7xl mx-auto">

      <div className="flex justify-between items-center mb-8">

  <div>
    <h1 className="text-4xl font-bold">
      {t("Account Settings")}
    </h1>

    <p className="text-slate-400 mt-2">
      {t("Customize your profile and application preferences.")}
    </p>
  </div>

<button
  onClick={handleSaveAllChanges}
  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl font-semibold"
>
    {t("Save All Changes")}
  </button>

</div>

      

      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT PANEL */}

        <div className="space-y-6">

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">
            <div className="flex justify-center">

              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center text-4xl font-bold text-black">
                
  <span className="text-4xl font-bold">
  {user?.displayName?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    "U"}
</span>

              </div>

            </div>

           <h2 className="text-center text-xl font-bold mt-5">
  {user?.displayName || "User"}
</h2>

            <p className="text-center text-slate-400">
  {user?.providerData?.[0]?.providerId === "google.com"
    ? "Google Account"
    : user?.providerData?.[0]?.providerId === "github.com"
    ? "GitHub Account"
    : "Email Account"}
</p>

            <button
id="profile-save-btn"
onClick={async () => {
  if (!editing) {
    setEditing(true);
    return;
  }

  if (!auth.currentUser) {
    alert("No authenticated user found.");
    return;
  }

  if (!name.trim()) {
    alert("Name cannot be empty.");
    return;
  }

  try {
    await updateProfile(auth.currentUser, {
      displayName: name.trim(),
    });

    setUser({ ...auth.currentUser });
    setEditing(false);

    alert("Profile updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to update profile.");
  }
}}
className="mt-6 w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold"
>
{editing ? "Save Profile" : "Edit Profile"}
</button>

          </div>

<div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">

            <h3 className="text-green-400 font-semibold text-lg">
              {t("About")}
            </h3>

            <p className="text-slate-400 mt-4">
              {t("Feature Flag Hub")}
            </p>

            <p className="text-slate-500">
              {t("Version 2.0")}
            </p>

          </div>

        </div>


        

        

        {/* RIGHT PANEL */}

        <div className="lg:col-span-2 space-y-6">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">

            <h2 className="text-xl font-bold text-green-400">
              {t("Account")}
            </h2>

            <div className="mt-6 space-y-5">

              <input
className="w-full bg-slate-800 rounded-xl p-3"
value={name}
readOnly={!editing}
onChange={(e) => setName(e.target.value)}
/>

              <input
                className="w-full bg-slate-800 rounded-xl p-3"
                value="Administrator"
                readOnly
              />

              <input
                className="w-full bg-slate-800 rounded-xl p-3"
                value={user?.email || t("No Email")}
                readOnly
              />

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">

            <h2 className="text-xl font-bold text-green-400">
              {t("Security")}
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mt-6">

              <button
  onClick={async () => {
    if (!auth.currentUser) {
      alert("No user is currently logged in.");
      return;
    }

    const newPassword = prompt("Enter your new password:");

    if (!newPassword) return;

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    try {
      await updatePassword(auth.currentUser, newPassword);

      alert("Password updated successfully!");
    } catch (error: any) {
      console.error(error);

      if (error.code === "auth/requires-recent-login") {
        alert("For security, please sign in again before changing your password.");
      } else {
        alert(error.message);
      }
    }
  }}
  className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl"
>
  {t("Change Password")}
</button>

              <button className="bg-slate-800 hover:bg-slate-700 p-4 rounded-xl">
                {t("Enable 2FA")}
              </button>

            </div>

          </div>

          

            <div className="grid lg:grid-cols-2 gap-6">

  {/* Notifications */}

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">

    <h2 className="text-xl font-bold text-green-400">
      🔔 {t("Notifications")}
    </h2>

    <div className="space-y-4 mt-6">

      <label className="flex justify-between items-center">
        <span>{t("Email Notifications")}</span>
        <input
  type="checkbox"
  checked={emailNotifications}
  onChange={(e) => setEmailNotifications(e.target.checked)}
  className="accent-emerald-500"
/>
      </label>

      <label className="flex justify-between items-center">
        <span>{t("Security Alerts")}</span>
        <input
  type="checkbox"
  checked={securityAlerts}
  onChange={(e) => setSecurityAlerts(e.target.checked)}
  className="accent-emerald-500"
/>
      </label>

      <label className="flex justify-between items-center">
        <span>{t("Weekly Reports")}</span>
        <input
  type="checkbox"
  checked={weeklyReports}
  onChange={(e) => setWeeklyReports(e.target.checked)}
  className="accent-emerald-500"
/>
      </label>

    </div>

  </div>

  {/* Preferences */}

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1">

    <h2 className="text-xl font-bold text-green-400">
      ⚙ {t("Preferences")}
    </h2>

    <div className="space-y-5 mt-6">

      <div>
        <label className="text-slate-400 text-sm">
          {t("Default Environment")}
        </label>

        <select
  className="w-full mt-2 bg-slate-800 rounded-xl p-3"
  value={defaultEnvironment}
  onChange={(e) => setDefaultEnvironment(e.target.value)}
>
  <option value="Development">
    {t("Development")}
  </option>

  <option value="Testing">
    {t("Testing")}
  </option>

  <option value="Production">
    {t("Production")}
  </option>
</select>
      </div>

      <div>
  <label className="text-slate-400 text-sm">
    {t("Language")}
  </label>

  <select
  className="w-full mt-2 bg-slate-800 rounded-xl p-3"
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
    <option value="en">🇺🇸 English</option>
<option value="hi">🇮🇳 Hindi</option>
<option value="te">🇮🇳 Telugu</option>
<option value="es">🇪🇸 Spanish</option>
<option value="fr">🇫🇷 French</option>
<option value="de">🇩🇪 German</option>
<option value="ta">🇮🇳 Tamil</option>
<option value="kn">🇮🇳 Kannada</option>
  </select>
</div>

      <button
  onClick={() => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
    alert("Preferences saved successfully!");
  }}
  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
>
  {t("Save Preferences")}
</button>

    </div>

  </div>

  

</div>

        </div>

      </div>

    </div>
  );
}