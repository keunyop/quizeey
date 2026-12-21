import { ccnaRoutingPost, subnetPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function CcnaRoutingArticle() {
  return <>
    <p className={styles.lead}>A packet for <strong>192.0.2.190</strong> goes to router B. Change the last octet to <strong>193</strong> and it goes to router A. Why did the next hop change?</p>
    <p>For ordinary destination-based forwarding, find every installed route that covers the destination. The route with the most matching prefix bits wins. This is called <strong>longest prefix match</strong>.</p>
    <p><ExamLink href={ccnaRoutingPost.practicePath}>Try the CCNA routing question first</ExamLink> or work through the example below.</p>

    <section aria-labelledby="ccna-forwarding">
      <h2 id="ccna-forwarding">Where does the /26 end?</h2>
      <p>Imagine a router with these three routes. All three next hops are reachable. A, B and C are labels for the neighbouring routers.</p>
      <div className={styles.tableWrap} role="region" tabIndex={0} aria-label="Installed IPv4 routes">
        <table className={styles.table}>
          <caption>Routes available for this example</caption>
          <thead><tr><th scope="col">Prefix</th><th scope="col">Next hop</th><th scope="col">Destination range</th></tr></thead>
          <tbody>
            <tr><th scope="row">192.0.2.0/24</th><td>A</td><td>192.0.2.0–192.0.2.255</td></tr>
            <tr><th scope="row">192.0.2.128/26</th><td>B</td><td>192.0.2.128–192.0.2.191</td></tr>
            <tr><th scope="row">0.0.0.0/0</th><td>C</td><td>Any IPv4 destination</td></tr>
          </tbody>
        </table>
      </div>
      <p>A /26 leaves six bits for the host portion, so each block spans 64 addresses. Starting at .128, the next block begins at .192. Subtract one to find the end of this block, .191.</p>
      <ul>
        <li><strong>192.0.2.190</strong> falls inside all three ranges. The /26 has the longest matching prefix, so the router sends the packet to B.</li>
        <li><strong>192.0.2.193</strong> falls outside B’s range. The /24 and /0 still match. The /24 wins, so the packet goes to A.</li>
      </ul>
      <p>Need a refresher on the block size? Work through the <a href={subnetPost.path}>IPv4 subnet calculations</a>.</p>
    </section>

    <section className={styles.quiz} aria-labelledby="ccna-route-check">
      <h2 id="ccna-route-check">Pick a next hop for each packet</h2>
      <p>Use the original table for each question. Choose A, B or C before opening the answer.</p>
      <h3>1. The destination is 192.0.2.127. Which next hop wins?</h3>
      <details><summary>Check answer 1</summary>
        <p><strong>A wins.</strong> B’s route begins at .128, one address too late. A covers .127, and its /24 is more specific than C’s default route.</p>
      </details>
      <h3>2. A has an administrative distance of 1 and B has 110. Where does 192.0.2.150 go?</h3>
      <details><summary>Check answer 2</summary>
        <p><strong>B wins.</strong> Both routes are already installed. The address falls within .128–.191, so the /26 beats A’s /24 and C’s /0. Administrative distance helps select between sources offering the same prefix during route installation. A lower distance cannot make the /24 win this lookup.</p>
      </details>
      <h3>3. The destination is 198.51.100.150. Does the .150 ending matter?</h3>
      <details><summary>Check answer 3</summary>
        <p><strong>C wins.</strong> A and B both require the first three octets to be 192.0.2. The destination starts with 198.51.100, so only the default route matches.</p>
      </details>
    </section>

    <aside className={styles.cta} aria-labelledby="ccna-quiz">
      <h2 id="ccna-quiz">Try five CCNA 200-301 questions</h2>
      <p>Check your reasoning on subnetting, switching and routing. Each question includes an explanation. You can review missed answers at the end.</p>
      <ExamLink href="/en/ccna-200-301?verNbr=202610&count=5">Start the free five-question quiz</ExamLink>
      <p>Want more practice? <ExamLink href="/en/ccna-200-301?verNbr=202610&count=23">Open all 23 questions</ExamLink>.</p>
    </aside>
    <section className={styles.sources} aria-labelledby="ccna-routing-reference">
      <h2 id="ccna-routing-reference">Further reading</h2>
      <p>Cisco explains how <a href="https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html">administrative distance and packet forwarding</a> apply at different stages. The example addresses come from the <a href="https://www.rfc-editor.org/rfc/rfc5737.html">IPv4 documentation ranges</a>.</p>
      <p>Quizeey wrote these examples and practice questions independently. Cisco has no role in preparing or endorsing them.</p>
    </section>
  </>;
}
