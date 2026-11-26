import { Link } from 'react-router-dom'
import { Users, FileText, MessageSquare, ThumbsUp } from 'lucide-react'
import Button from '../../ui/Button'
import Spinner from '../../ui/Spinner'
import Table, { Td } from '../../ui/Table'
import StatusPill from '../../ui/StatusPill'
import PageHeader from '../../admin/PageHeader'
import Panel from '../../admin/Panel'
import StatCard from '../../admin/StatCard'
import BarChart from '../../admin/BarChart'
import useFetch from '../../hooks/useFetch'
import { getStats } from '../../api/admin'
import { formatDate } from '../../utils/time'

export default function Dashboard() {
  const { data, loading, error } = useFetch(getStats)

  if (loading) return <div className="flex justify-center py-32"><Spinner /></div>
  if (error) return <p role="alert" className="py-20 text-center text-red-700">{error}</p>

  const { totals, changes, postsPerMonth, categories, recentPosts } = data
  const maxMonth = Math.max(...categories.map((c) => c.thisMonth), 1)
  const top = categories[0]

  return (
    <>
      <PageHeader title="Dashboard" subtitle="See how the community is doing at a glance.">
        <Button to="/admin/announcements">+ New announcement</Button>
      </PageHeader>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Users" value={totals.users} change={changes.users} icon={Users} />
        <StatCard label="Posts" value={totals.posts} change={changes.posts} icon={FileText} />
        <StatCard label="Comments" value={totals.comments} change={changes.comments} icon={MessageSquare} />
        <StatCard label="Reactions" value={totals.reactions} icon={ThumbsUp} />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <h2 className="text-lg font-semibold text-forest">Posts per month</h2>
          <p className="mb-6 mt-1 text-[13px] text-moss">How much the team has been posting this year</p>
          <BarChart data={postsPerMonth} />
        </Panel>

        <Panel>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-forest">Booming categories</h2>
              <p className="mt-1 text-[13px] text-moss">Posts this month vs last month</p>
            </div>
            {top.thisMonth > 0 && (
              <span className="shrink-0 rounded-full bg-clay/50 px-2.5 py-1 text-[11px] font-semibold text-forest">
                {top.category}s trending
              </span>
            )}
          </div>

          <div className="mt-6 space-y-5">
            {categories.map((c) => (
              <div key={c.category}>
                <div className="flex items-center justify-between text-sm">
                  <p>
                    <span className="font-semibold text-forest">{c.category}s</span>
                    <span className="ml-2 text-[13px] text-moss">{c.thisMonth} this month</span>
                  </p>
                  <span className="font-semibold text-teal">
                    {c.growth == null ? (c.thisMonth > 0 ? 'New' : '—') : `${c.growth > 0 ? '+' : ''}${c.growth}%`}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-clay/35">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${(c.thisMonth / maxMonth) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-forest">Recent posts</h2>
            <p className="mt-1 text-[13px] text-moss">The newest posts across the community</p>
          </div>
          <Button variant="secondary" to="/admin/posts">See all</Button>
        </div>

        <Table columns={['Post', 'Category', 'Date', 'Status']}>
          {recentPosts.map((p) => (
            <tr key={p.id}>
              <Td>
                <Link to={`/community/${p.slug}`} className="font-semibold text-forest transition hover:text-teal">
                  {p.title}
                </Link>
                <p className="text-xs text-moss">by {p.author?.name ?? 'Former user'}</p>
              </Td>
              <Td>{p.category}</Td>
              <Td className="text-moss">{formatDate(p.createdAt)}</Td>
              <Td>
                <StatusPill tone={p.status === 'published' ? 'teal' : 'clay'}>
                  {p.status === 'published' ? 'Published' : 'Hidden'}
                </StatusPill>
              </Td>
            </tr>
          ))}
        </Table>
      </div>
    </>
  )
}