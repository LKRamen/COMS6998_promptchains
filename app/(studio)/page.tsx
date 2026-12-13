import { requireAdmin } from "../../lib/auth";
import ChainList from "../components/chain-list";
import { rpcError } from "../../lib/api-errors";
import { publishedStyles } from "../../lib/published-styles";
import styles from "./published.module.css";

export default async function Home() {
  const { client } = await requireAdmin();
  const { data, error } = await client.rpc("chain_tool_read", { p_id: null });
  rpcError(error);
  const recent = await client.rpc("brainrot_discover", {
    p_sort: "new", p_query: null, p_username: null, p_id: null, p_offset: 0, p_exclude: [],
  }).then(({ data, error }) => error || !Array.isArray(data) ? null : publishedStyles(data),
    () => null);
  return <>
    <ChainList chains={data?.rows ?? []}/>
    <details className={styles.panel}>
      <summary>What creators publish on Quip</summary>
      {!recent ? <p>Publication data is unavailable. Refresh to retry.</p>
        : !recent.length ? <p>No public memes yet.</p> : <>
          <p>Latest {recent.reduce((sum,r) => sum + r.posts, 0)} public posts. Use these styles to choose your next prompt experiment. Likes earn the creator 5 XP each. These are style totals, not results attributed to a specific chain version.</p>
          <table><thead><tr><th>Style</th><th>Creators</th><th>Posts</th><th>Likes</th></tr></thead>
            <tbody>{recent.map(r => <tr key={r.style}><th scope="row">{r.style}</th>
              <td>{r.creators}</td><td>{r.posts}</td><td>{r.likes}</td></tr>)}</tbody>
          </table>
        </>}
    </details>
  </>;
}
