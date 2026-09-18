/**
 * Aegis Range - Mission & Tutorial Data Specifications
 * Supports data-driven tutorials, theory cards, and interactive sandboxes.
 */

export const MISSIONS = {
  'sql-001': {
    id: 'SQL-001',
    slug: 'sql-001',
    number: '01',
    title: 'BREAK THE GATE',
    subtitle: 'SQL Injection — Authentication Bypass',
    category: 'Web Security',
    difficulty: 'Beginner',
    points: 100,
    flag: 'AEGIS{sql_injection_basic}',
    briefing: 'An enterprise authentication portal accepts user credentials and constructs a raw database query using direct string concatenation. Craft a boolean payload to alter query logic and bypass access controls.',
    skillContribution: { exploitation: 2, efficiency: 1 },
    steps: [
      {
        id: 'step-inspect-query',
        title: 'Step 1: Inspect the Query Structure',
        dialogue: "SIGNAL ACQUIRED. Look at the database query box below. Notice how the backend constructs its verification logic.",
        instruction: "Inspect the Backend SQL Construction code in the query panel.",
        targetSelector: '#tutorial-query-box',
        theory: {
          what: "The backend server builds an SQL string by combining raw user input: SELECT * FROM users WHERE username = '$user' AND password = '$password';",
          why: "When user input is directly concatenated without sanitization or parameterization, characters like single quotes (') modify the syntax of the query itself.",
          defense: "Developers must use Parameterized Queries (Prepared Statements) so user input is strictly treated as data values rather than executable SQL syntax."
        },
        conditionType: 'ack'
      },
      {
        id: 'step-test-payload',
        title: 'Step 2: Test Query Behavior with Payload',
        dialogue: "Don't attack blindly. Test what happens when you supply a single-quote payload like admin' -- into the username field.",
        instruction: "Enter admin' -- into the Username field and click 'Test Query'.",
        targetSelector: '#sim-user-input',
        theory: {
          what: "The single quote (') terminates the literal username string. The double-dash (--) comments out the remainder of the query, nullifying the password verification entirely.",
          why: "The SQL engine interprets everything after -- as a comment, evaluating the query as SELECT * FROM users WHERE username = 'admin';",
          defense: "Prepared statements treat admin' -- as a literal string value for the username, causing a lookup for an exact username with quotes and dashes rather than executing comment logic."
        },
        conditionType: 'query_simulated'
      },
      {
        id: 'step-submit-flag',
        title: 'Step 3: Recover & Submit the Flag',
        dialogue: "AUTHENTICATION BYPASSED! The secret access flag has been extracted from the database response. Submit it to finalize the mission.",
        instruction: "Copy or insert the discovered flag into the Flag field and click 'Submit Flag'.",
        targetSelector: '#tutorial-flag-input',
        theory: {
          what: "You successfully forced the authentication query to evaluate to true for the administrative account, obtaining the target flag.",
          why: "Authentication gates without parameterized queries are vulnerable to complete credential bypass and unauthorized administrative elevation.",
          defense: "Always implement prepared statements with typed parameters in web applications (e.g. PDO in PHP, parameterized SQL in Node/Python/Java)."
        },
        conditionType: 'flag_submitted'
      }
    ],
    debrief: {
      summary: 'You successfully demonstrated how unescaped user input alters relational database query logic to bypass authentication controls.',
      takeaways: [
        'User input must never be directly concatenated into database queries.',
        'Single quotes break string boundary contexts in SQL statements.',
        'Comment sequences (-- or /* */) nullify conditional security checks.',
        'Parameterized queries (Prepared Statements) are the primary industry defense.'
      ],
      nextMissionSlug: 'xss-001'
    }
  },

  'xss-001': {
    id: 'XSS-001',
    slug: 'xss-001',
    number: '02',
    title: 'ECHO CHAMBER',
    subtitle: 'Cross-Site Scripting — Untrusted HTML Rendering',
    category: 'Web Security',
    difficulty: 'Beginner',
    points: 100,
    flag: 'AEGIS{xss_echo_stored_context}',
    briefing: 'The Aegis Community Message Board reflects messages posted by users directly into the DOM without sanitization or output encoding. Demonstrate how malicious HTML/JavaScript executes in the browser.',
    skillContribution: { exploitation: 1, defense: 2 },
    steps: [
      {
        id: 'step-post-normal',
        title: 'Step 1: Observe Standard Message Rendering',
        dialogue: "SIGNAL ACQUIRED. Enter a friendly message on the board to observe how the browser receives and displays user input.",
        instruction: "Type a normal message like 'Hello Operative' and post it to the board.",
        targetSelector: '#board-message-input',
        theory: {
          what: "When users post text, web applications take that data and render it back onto the web page for other users to see.",
          why: "If the application treats user data as raw HTML instead of safe plain text, browsers will interpret HTML tags as instructions.",
          defense: "Applications must encode special HTML characters (&, <, >, \", ') or use safe DOM methods like element.textContent instead of innerHTML."
        },
        conditionType: 'message_posted'
      },
      {
        id: 'step-test-html',
        title: 'Step 2: Inject Simulated Markup',
        dialogue: "Now, let's see what happens if we submit an HTML payload like <u><b>Operative Alert</b></u> or a simulated <script> tag.",
        instruction: "Select or type the formatting payload into the board to test if the browser executes it as active HTML.",
        targetSelector: '#board-message-input',
        theory: {
          what: "Notice how the text was rendered with bold and underlined formatting rather than showing the literal tags.",
          why: "Because the application used unescaped markup insertion (such as innerHTML), the browser parsed user input as executable DOM structure.",
          defense: "Context-aware output encoding ensures that characters like < are converted to &lt; so the browser renders them visually without executing them."
        },
        conditionType: 'markup_injected'
      },
      {
        id: 'step-submit-xss-flag',
        title: 'Step 3: Recover & Submit the Flag',
        dialogue: "EXPLOITATION CONFIRMED. The message board executed the unauthorized script payload and surfaced the session token flag!",
        instruction: "Submit the extracted flag AEGIS{xss_echo_stored_context} to complete the mission.",
        targetSelector: '#board-flag-input',
        theory: {
          what: "Cross-Site Scripting (XSS) allows attackers to execute arbitrary JavaScript in the victim's browser, potentially stealing session cookies, redirecting traffic, or defacing pages.",
          why: "Browsers cannot differentiate between legitimate scripts delivered by the developer and malicious scripts injected by attackers via unsanitized data.",
          defense: "Use modern component frameworks with automatic HTML escaping (like React JSX), Content Security Policy (CSP), and HTTP-only cookie flags."
        },
        conditionType: 'xss_flag_submitted'
      }
    ],
    debrief: {
      summary: 'You demonstrated Cross-Site Scripting by observing how browsers interpret unsanitized user content as active DOM instructions.',
      takeaways: [
        'Untrusted input rendered into HTML contexts must always be context-encoded.',
        'Never use raw innerHTML with unvetted user input.',
        'Content Security Policy (CSP) provides defense-in-depth against unauthorized scripts.',
        'Use modern frameworks with default escaping and set HttpOnly flags on session tokens.'
      ],
      nextMissionSlug: 'recon-001'
    }
  },

  'recon-001': {
    id: 'RECON-001',
    slug: 'recon-001',
    number: '03',
    title: 'GHOST IN THE NETWORK',
    subtitle: 'Reconnaissance & Service Enumeration',
    category: 'Reconnaissance',
    difficulty: 'Beginner',
    points: 100,
    flag: 'AEGIS{recon_port_80_attack_surface}',
    briefing: 'Before attempting an offensive intrusion, an ethical hacker must discover available attack surfaces. Enumerate active network ports and services running on simulated host training.aegis.',
    skillContribution: { reconnaissance: 2, enumeration: 2 },
    steps: [
      {
        id: 'step-recon-target',
        title: 'Step 1: Identify the Target Host',
        dialogue: "SIGNAL ACQUIRED. An unknown node named training.aegis has appeared on the tactical network map. We must inspect its exposed ports.",
        instruction: "Click 'Scan Host' to send a simulated SYN enumeration probe across standard network ports.",
        targetSelector: '#btn-scan-host',
        theory: {
          what: "Port scanning sends network packets to specific TCP/UDP port numbers (0–65535) to determine which services are listening.",
          why: "Every open port corresponds to a software service (SSH, HTTP, Database) that potentially contains misconfigurations or unpatched vulnerabilities.",
          defense: "Follow the principle of least privilege: close unused ports, implement firewalls, and restrict administrative services to private management VPNs."
        },
        conditionType: 'host_scanned'
      },
      {
        id: 'step-analyze-services',
        title: 'Step 2: Analyze Discovered Services',
        dialogue: "The scan returned three active ports: 22 (SSH), 80 (HTTP), and 443 (HTTPS). Examine which service exposes the widest public attack surface.",
        instruction: "Inspect the service telemetry table and click on the Web Service (Port 80) to inspect its HTTP banner headers.",
        targetSelector: '#port-row-80',
        theory: {
          what: "Port 80 runs an unencrypted HTTP web server hosting an outdated portal framework.",
          why: "Web applications typically have the largest and most complex attack surfaces because they expose custom code, user inputs, and database backends.",
          defense: "Enforce HTTPS (Port 443) with HSTS, disable unencrypted HTTP, and keep server headers minimal to prevent version disclosure."
        },
        conditionType: 'service_analyzed'
      },
      {
        id: 'step-submit-recon-flag',
        title: 'Step 3: Conclude Reconnaissance & Submit Flag',
        dialogue: "RECON COMPLETE. You identified the vulnerable web service vector and extracted the intelligence briefing flag. Submit it to conclude.",
        instruction: "Enter the discovered flag AEGIS{recon_port_80_attack_surface} to complete the reconnaissance mission.",
        targetSelector: '#recon-flag-input',
        theory: {
          what: "Reconnaissance provides the intelligence necessary to make strategic, informed decisions during ethical penetration testing.",
          why: "Blindly attempting exploits without service enumeration causes alerts, wastes time, and risks system crashes.",
          defense: "Conduct regular attack surface management (ASM) audits to eliminate forgotten or shadow IT servers."
        },
        conditionType: 'recon_flag_submitted'
      }
    ],
    debrief: {
      summary: 'You executed simulated network service enumeration, identified open ports, and isolated the primary web attack surface.',
      takeaways: [
        'Reconnaissance and enumeration are critical precursors to informed exploitation.',
        'Port 22 provides remote terminal access (SSH); Port 80/443 hosts web interfaces.',
        'Web applications usually represent the most dynamic and accessible attack vector.',
        'Minimizing exposed ports reduces the overall organizational attack footprint.'
      ],
      nextMissionSlug: null
    }
  }
};
