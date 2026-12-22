import { networkPlusDnsPost, subnetPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function NetworkPlusDnsArticle() {
  return <>
    <p className={styles.lead}>Two laptops join the office Wi-Fi. Neither can open the staff portal. One has a working IP address. The other shows 169.254.72.38. Would you start with the same check?</p>
    <p><strong>DHCP</strong> can give a laptop its IP address and network settings. <strong>DNS</strong> helps the laptop find a server’s address from its name. For each case below, decide which step failed first.</p>
    <p><ExamLink href={networkPlusDnsPost.practicePath}>Try a Network+ question before reading the answers</ExamLink></p>

    <section className={styles.quiz} aria-labelledby="dns-case">
      <h2 id="dns-case">1. The server replies by IP, but its name fails</h2>
      <p>Maya’s laptop has a valid lease on the office network. The portal server at 192.0.2.45 replies to a ping. When Maya looks up <code>staff.example</code>, her laptop reports that the name does not exist. A colleague on the same network gets the expected address for that name.</p>
      <p>Would you check the name lookup or request a longer lease?</p>
      <details><summary>Check answer 1</summary>
        <p><strong>Check the name lookup first.</strong> Compare the spelling and the DNS server each laptop uses. A cached negative answer could also explain why the two laptops disagree.</p>
        <p>Extending the lease changes how long Maya can keep her address. It does not correct a missing DNS record. A ping reply tells you the server answered that probe. The web application could still be unavailable.</p>
      </details>
    </section>

    <section className={styles.quiz} aria-labelledby="dhcp-case">
      <h2 id="dhcp-case">2. The laptop has a 169.254 address</h2>
      <p>Leo’s laptop normally gets an address in 10.40.8.0/24 through DHCP. Today the adapter shows an automatically assigned 169.254.72.38 address, no default gateway and no active IPv4 lease. The portal is on a different network.</p>
      <p>Which would help more, checking for a lease or clearing the browser cache?</p>
      <details><summary>Check answer 2</summary>
        <p><strong>Check whether the laptop can obtain a lease.</strong> The 169.254.0.0/16 range is for IPv4 link-local communication. Routers do not forward traffic with a link-local source address to the remote portal.</p>
        <p>Check whether other laptops on the same network received fresh leases. That helps narrow the problem. A single link-local address cannot establish that the DHCP server is down. Clearing the browser cache would leave the missing network configuration unchanged.</p>
      </details>
      <p><ExamLink href="/en/comptia-n10-009?questId=8000025503&verNbr=202610">Practice the link-local address question</ExamLink></p>
    </section>

    <section className={styles.quiz} aria-labelledby="options-case">
      <h2 id="options-case">3. The lease is valid and the DNS server is wrong</h2>
      <p>After a network change, newly connected laptops get valid addresses and gateways. Their leases list a retired DNS server. Laptops that still use the current resolver can find the portal. Where should the team look?</p>
      <details><summary>Check answer 3</summary>
        <p><strong>Check the DNS server list supplied by DHCP.</strong> In DHCPv4, option 6 can tell clients which DNS servers to use. A successful lease can carry an outdated setting.</p>
        <p>The useful clue is that the problem follows a specific resolver. Changing the portal’s address record would leave the affected laptops asking the retired server.</p>
      </details>
    </section>

    <aside className={styles.cta} aria-labelledby="network-plus-practice">
      <h2 id="network-plus-practice">Practice with the Network+ N10-009 set</h2>
      <p>Start with a subnet calculation, then apply the two troubleshooting clues. The full set has 12 questions, including switching, routing and network operations. If you chose a shorter session before, you can keep that length. Each answer includes an explanation.</p>
      <ExamLink href="/en/comptia-n10-009?verNbr=202610">Open the free Network+ practice set</ExamLink>
      <p>Need help with the first question? <a href={subnetPost.path}>Work through a /26 subnet example</a>.</p>
    </aside>

    <section className={styles.sources} aria-labelledby="network-plus-sources">
      <h2 id="network-plus-sources">Check the networking rules</h2>
      <p>Quizeey wrote these study cases independently using the <a href="https://assets.ctfassets.net/82ripq7fjls2/113XqW3JHT7AlIU33M63I0/af42da2af7383a38f318bad10aa9afbd/Network_Plus_N10-009_Exam_Objectives.pdf">CompTIA Network+ N10-009 objectives (PDF)</a>.</p>
      <p>See the standards for <a href="https://www.rfc-editor.org/rfc/rfc1034">DNS</a>, <a href="https://www.rfc-editor.org/rfc/rfc2308">negative caching</a>, <a href="https://www.rfc-editor.org/rfc/rfc2131">DHCP</a>, <a href="https://www.rfc-editor.org/rfc/rfc2132#section-3.8">DHCP option 6</a> and <a href="https://www.rfc-editor.org/rfc/rfc3927#section-2.7">IPv4 link-local traffic</a>.</p>
    </section>
  </>;
}
