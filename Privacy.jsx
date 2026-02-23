const Privacy = () => {
  return (
    <div className="container py-5">
      <h1 className="mb-3">Privacy Policy</h1>
      <p className="text-muted">Last updated: 06 December 2025</p>

      <p>
        BloodCare Foundation is an organization
        which functions with the aim to promote voluntary blood donation and
        spread awareness among the people to donate blood which is helpful for
        the poor and needy.
      </p>

      <h4 className="mt-4">1. What data do we collect?</h4>
      <ul>
        <li>Name and email entered during registration or forms.</li>
        <li>City, blood group and basic health information you type.</li>
        <li>Dummy camp / donation details that you submit.</li>
      </ul>

      <h4 className="mt-4">2. Where is the data stored?</h4>
      <p>
        For the project, most data is stored only in your browser using{" "}
        <code>localStorage</code>. In a real system, data would be stored
        securely on a server with proper encryption and access control.
      </p>

      <h4 className="mt-4">3. How do we use your information?</h4>
      <p>Information is used only to:</p>
      <ul>
        <li>Display demo donor / recipient dashboards.</li>
        <li>Match you with hospital blood requests (demo logic).</li>
        <li>Generate sample donation certificates.</li>
      </ul>

      <h4 className="mt-4">4. Sharing of information</h4>
      <p>
        This is a closed academic project. We do not share your data with any
        third-party services. If this project is taken live in future, a proper
        legal privacy policy will be created as per applicable laws.
      </p>

      <h4 className="mt-4">5. Cookies & tracking</h4>
      <p>
        We do not use any tracking cookies, analytics or advertising tools in
        this demo version.
      </p>

      <h4 className="mt-4">6. Your control over data</h4>
      <p>
        You can clear the saved demo data any time by clearing your browser
        storage (localStorage) for this site.
      </p>

      <h4 className="mt-4">7. Contact</h4>
      <p>
        For questions about this project, you can reach us at{" "}
        <strong>contact@bloodcare.org</strong>.
      </p>

      <p className="mt-4 small text-muted">
        Note: This page is for educational purposes only and does not represent
        a real organisation&apos;s legal policy.
      </p>
    </div>
  );
};

export default Privacy;
