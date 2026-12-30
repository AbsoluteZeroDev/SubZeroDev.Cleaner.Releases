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
    <a class="guide-link" href="/docs/">Guide</a>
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
    <figure class="shot">
      <img src="/cleanup.png" width="1082" height="811" alt="Cleaner&rsquo;s Cleanup page: 348.3 MB selected, with Junk, Browser and Registry tabs and a checkbox for each category">
      <figcaption>Preview 3 after a scan of a clean test machine.</figcaption>
    </figure>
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

const guide = `
<header class="bar">
  <a class="mark" href="/"><img src="/icon.png" width="32" height="32" alt="">SubZeroDev Cleaner</a>
  <nav>
    <a class="guide-link" href="/docs/" aria-current="page">Guide</a>
    <a href="/#cleans">What it cleans</a>
    <a href="/#undo">Safety</a>
    <a href="/#install">Install</a>
    <a class="button small" href="${setup}">Download</a>
  </nav>
</header>
<main class="guide">
  <section class="hero">
    <p class="eyebrow">Guide &middot; 1.0.0-preview.3</p>
    <h1>Using Cleaner</h1>
    <p class="lead">Scan, read the preview, remove what you choose. <strong>Read <a href="#defaults">what starts ticked</a> before your first clean.</strong></p>
    <ul class="toc">
      <li><a href="#first">A first clean</a></li>
      <li><a href="#defaults">What starts ticked</a></li>
      <li><a href="#skip">Leaving things out</a></li>
      <li><a href="#drive">Drive usage</a></li>
      <li><a href="#history">History and undo</a></li>
      <li><a href="#settings">Settings</a></li>
      <li><a href="#known">Known problems</a></li>
    </ul>
  </section>

  <section id="first">
    <h2>A first clean</h2>
    <figure class="shot">
      <img loading="lazy" src="/cleanup.png" width="1082" height="811" alt="Cleaner&rsquo;s Cleanup page: 348.3 MB selected, with Junk, Browser and Registry tabs and a checkbox for each category">
      <figcaption>Preview 3 after a scan of a clean test machine.</figcaption>
    </figure>
    <ol>
      <li>Start Cleaner. On an administrator account Windows asks once for administrator rights. A standard account runs without them and can restart as administrator.</li>
      <li>Wait for the scan. The window can show as not responding until the first one finishes.</li>
      <li>On <strong>Cleanup</strong>, open the <strong>Junk</strong>, <strong>Browser</strong> and <strong>Registry</strong> tabs. Expand a category to see its items and why each can be removed. Untick what you want to keep.</li>
      <li>Choose <strong>Review selection</strong>. This is the last look: only what the preview lists is acted on. <strong>Save preview as text</strong> keeps a copy.</li>
      <li>Confirm the removal. Each item is checked again just before it goes, and is skipped if it changed or is in use.</li>
    </ol>
    <p>Close your browsers first if you want their caches cleaned: a running browser&rsquo;s cache is skipped.</p>
  </section>

  <section id="defaults">
    <h2>What starts ticked</h2>
    <p class="warning">Almost everything starts ticked, <strong>including the registry checks, deleted programs&rsquo; Windows services and their firewall rules</strong>. Look through the Registry tab, or untick it, if you are not sure.</p>
    <dl>
      <dt>Starts unticked</dt>
      <dd>Your Recycle Bin, the component store cleanup and its deeper <kbd>ResetBase</kbd> form, a previous Windows installation and upgrade leftovers, Playwright and Puppeteer browser downloads, and NuGet&rsquo;s global packages.</dd>
      <dt>Cannot be undone</dt>
      <dd>Every file deletion, component store cleanup and the previous Windows installation. Files do not go to the Recycle Bin.</dd>
      <dt>Can be put back</dt>
      <dd>Registry entries, services and firewall rules, from History.</dd>
    </dl>
  </section>

  <section id="skip">
    <h2>Leaving things out</h2>
    <p>Untick a single finding for this run, or use <strong>Exclude</strong> to keep it out of later scans: the item or its folder, for one rule or for all rules. Exclusions are listed in Settings, where you can remove them.</p>
  </section>

  <section id="drive">
    <h2>Drive usage</h2>
    <p><strong>Largest folders</strong> shows what is using the system drive. <strong>Possibly junk</strong> lists large folders Cleaner does not recognise. It never deletes those: the only action is opening them in File Explorer.</p>
  </section>

  <section id="history">
    <h2>History and undo</h2>
    <p><strong>History</strong> lists completed runs. For registry entries, services and firewall rules, <strong>Put back</strong> restores what was removed, and <strong>Save as .reg</strong> exports registry entries. Put back never overwrites: if something has changed since, it shows the difference and writes nothing. A restored service or firewall rule takes effect after a restart.</p>
    <p class="warning">Uninstalling Cleaner removes History, and the registry undo with it.</p>
  </section>

  <section id="settings">
    <h2>Settings</h2>
    <ul>
      <li><strong>Theme:</strong> system, light or dark.</li>
      <li><strong>Recycle Bin:</strong> which of your own items a scan offers.</li>
      <li><strong>Updates:</strong> check at startup, or check now. Updates install only when you agree and only when signed by the publisher.</li>
      <li><strong>Exclusions</strong> and <strong>data packs</strong> you have added.</li>
      <li><strong>Licence:</strong> the app is free to use; the licence key is not required.</li>
    </ul>
    <p>Settings and History are in <kbd>%LOCALAPPDATA%\\SubZeroDev\\Cleaner</kbd>.</p>
  </section>

  <section id="known">
    <h2>Known problems</h2>
    <ul>
      <li>Many registry entries are labelled &ldquo;Startup entry&rdquo;.</li>
      <li>Some registry entries are listed twice, and the second is reported as left alone.</li>
      <li>Free space can rise by less than the size reported as freed.</li>
      <li>The app and installers are not code-signed.</li>
      <li>Only the system drive and the signed-in account on English Windows are cleaned.</li>
    </ul>
    <p>See the <a href="${release}">release notes</a>.</p>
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
    {
      path: "/docs/",
      body: guide,
      metadata: {
        title: "Using SubZeroDev Cleaner",
        description: "A first clean, what starts ticked, history and undo, and known problems.",
        canonicalUrl: "https://cleaner.subzerodev.com/docs/",
      },
    },
  ],
});
