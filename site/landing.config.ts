import { defineLandingPage } from "subzerodev-platform-ui-landing-page";

const releases = "https://github.com/AbsoluteZeroDev/SubZeroDev.Cleaner.Releases/releases";
const release = `${releases}/tag/v1.0.0-preview.3`;
const asset = (file: string) =>
  `${releases}/download/v1.0.0-preview.3/SubZeroDev.Cleaner-1.0.0-preview.3-win-preview${file}`;
const setup = asset("-Setup.exe");

const body = `
<header class="bar">
  <span class="mark"><img src="/icon.png" width="32" height="32" alt="">SubZeroDev Cleaner</span>
  <nav>
    <a href="#cleans">What it cleans</a>
    <a href="#undo">Safety</a>
    <a href="#install">Install</a>
    <a class="button small" href="${setup}">Download</a>
  </nav>
</header>
<main>
  <section class="hero">
    <p class="eyebrow">Free preview &middot; Windows 10 and 11</p>
    <h1>See what goes before it goes</h1>
    <p class="lead">A Windows disk cleaner that shows exactly what it will remove before it removes anything. You choose what goes, and nothing outside the preview is touched.</p>
    <p class="actions">
      <a class="button" href="${setup}">Download for Windows</a>
      <span class="note">1.0.0-preview.3, unsigned. No ads, no nag screens, no data collection.</span>
    </p>
  </section>

  <section>
    <h2>Your call, item by item</h2>
    <div class="columns">
      <div>
        <h3>Look first</h3>
        <p>Open a category to see its items and why they can be removed. Save the preview or the result as a text file.</p>
      </div>
      <div>
        <h3>Leave things out</h3>
        <p>Untick single findings, or exclude an item or its folder, for one rule or for all of them.</p>
      </div>
      <div>
        <h3>See what takes space</h3>
        <p>Drive usage shows the largest folders. Those it only suspects are junk can be opened in File Explorer, never removed.</p>
      </div>
    </div>
  </section>

  <section id="cleans">
    <h2>What it cleans</h2>
    <div class="columns two">
      <div>
        <h3>Windows leftovers</h3>
        <p>Temporary files at least a day old, downloaded updates, Delivery Optimization files, logs, crash dumps, error reports, thumbnail and shader caches, and superseded update components through Windows&rsquo; own DISM tool. Your Recycle Bin too, if you tick it.</p>
      </div>
      <div>
        <h3>Browser caches</h3>
        <p>Chrome, Edge, Firefox, Brave, Vivaldi, Opera and Opera GX. Caches only: not history, cookies, sign-ins or saved passwords.</p>
      </div>
      <div>
        <h3>Apps and developer tools</h3>
        <p>Caches from apps such as Discord, Slack, Teams, Spotify, Visual Studio Code, Cursor, Claude and ChatGPT. Download caches from npm, pip, uv, Bun and NuGet.</p>
      </div>
      <div>
        <h3>Dead registry entries</h3>
        <p>Startup and uninstall entries, app paths, program components, file associations, fonts and more that point at something that is no longer there. Also stopped services and firewall rules whose program has been deleted.</p>
      </div>
    </div>
    <p>Under Advanced, unticked until you choose them: leftovers of a previous Windows installation and of upgrades. Windows protects much of <kbd>Windows.old</kbd>, so part of it stays.</p>
  </section>

  <section id="undo">
    <h2>What can be undone</h2>
    <dl>
      <dt>Registry entries, services and firewall rules</dt>
      <dd>Saved to History before removal, so you can put them back from there. A restored service or firewall rule takes effect after a restart.</dd>
      <dt>Files</dt>
      <dd>Deleted permanently. They do not go to the Recycle Bin.</dd>
      <dt>Update components and old Windows</dt>
      <dd>Cannot be undone. The deeper component cleanup and the previous installation are off by default and ask you to confirm.</dd>
      <dt>Uninstalling</dt>
      <dd>Removes settings and History, and with them the registry undo.</dd>
    </dl>
  </section>

  <section id="install">
    <h2>Install</h2>
    <p class="warning"><strong>Using an earlier preview?</strong> Update before you clean if you keep git repositories in your Temp folder. Earlier previews offered their files for deletion; Preview 3 lists them and leaves them alone.</p>
    <div class="columns">
      <div>
        <h3>Setup</h3>
        <p><a href="${setup}">Download the installer</a>. Installs for your account.</p>
      </div>
      <div>
        <h3>MSI</h3>
        <p><a href="${asset(".msi")}">Download the MSI</a>. For your account, or for the whole machine.</p>
      </div>
      <div>
        <h3>Portable</h3>
        <p><a href="${asset("-Portable.zip")}">Download the ZIP</a>. Unpack and run.</p>
      </div>
    </div>
    <p class="warning">The app and installers are not code-signed. Windows may warn you, and the administrator prompt says &ldquo;Unknown publisher&rdquo;. Check a download against <a href="${releases}/download/v1.0.0-preview.3/SHA256SUMS">SHA256SUMS</a>.</p>
    <h3>Requirements</h3>
    <p>Windows 10 (22H2) or Windows 11, x64. It cleans the system drive and the signed-in account on English Windows; Windows Server and ARM64 are not supported. A standard account can clean its own files; the rest needs administrator rights.</p>
    <p>Look for newer previews on the <a href="${releases}">releases page</a>.</p>
  </section>

  <section>
    <h2>Privacy and terms</h2>
    <p>No telemetry and no data collection. The only network traffic is checking for and downloading updates; you can turn off the check at startup. Updates install only when you agree and only when signed by the publisher. Settings and History stay on your PC, in <kbd>%LOCALAPPDATA%\\SubZeroDev\\Cleaner</kbd>.</p>
    <p>Preview 3 is free to use and comes with no warranty. It is licensed under the GNU General Public License, version 3 or later, as shown in the app&rsquo;s Settings. Release notes are on the <a href="${release}">release page</a>.</p>
  </section>
</main>
<footer>SubZeroDev Cleaner by <a href="https://subzerodev.com/">SubZeroDev</a></footer>`;

export default defineLandingPage({
  styles: ["site/page.css"],
  routes: [
    {
      path: "/",
      body,
      metadata: {
        title: "SubZeroDev Cleaner: a Windows disk cleaner that shows what it will remove",
        description:
          "Preview every file and registry entry before anything is removed. Free preview for Windows 10 and 11, with no nag screens and no data collection.",
        canonicalUrl: "https://cleaner.subzerodev.com/",
      },
    },
  ],
});
