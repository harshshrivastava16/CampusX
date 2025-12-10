import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react'

const LeaderboardCard = ({ entry, rank, type = 'society' }) => {
  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-7 w-7 text-yellow-500 drop-shadow" />
      case 2:
        return <Medal className="h-7 w-7 text-gray-400 drop-shadow" />
      case 3:
        return <Award className="h-7 w-7 text-amber-600 drop-shadow" />
      default:
        return <span className="text-lg font-bold text-gray-400">#{rank}</span>
    }
  }

  const getRankBadge = (rank) => {
    if (rank <= 3) {
      const colors = {
        1: 'bg-yellow-100 text-yellow-800',
        2: 'bg-gray-100 text-gray-800',
        3: 'bg-amber-100 text-amber-800',
      }
      return (
        <Badge className={`${colors[rank]} font-semibold`}>
          Rank #{rank}
        </Badge>
      )
    }
    return null
  }

  const cardHighlight =
    rank === 1
      ? 'border-yellow-400 shadow-lg shadow-yellow-100/50'
      : rank === 2
      ? 'border-gray-300 shadow-md'
      : rank === 3
      ? 'border-amber-400 shadow-md'
      : 'border-gray-100'

  return (
    <Card
      className={`hover:shadow-lg transition-transform transform hover:-translate-y-1 border ${cardHighlight}`}
    >
      <CardContent className="p-5">
        <div className="flex items-center space-x-4">
          {/* Rank */}
          <div className="flex-shrink-0">{getRankIcon(rank)}</div>

          {/* Avatar + Info */}
          <div className="flex items-center space-x-3 flex-1">
            <Avatar className="h-12 w-12 ring-2 ring-offset-2 ring-primary/20">
              <AvatarImage src={entry.avatar} />
              <AvatarFallback className="bg-primary text-white">
                {entry.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-lg truncate">{entry.name}</h3>
                {getRankBadge(rank)}
              </div>
              <p className="text-gray-600 text-sm line-clamp-1">
                {entry.description || `${entry.eventsCount} events organized`}
              </p>
              {entry.category && (
                <Badge
                  variant="outline"
                  className="text-xs mt-1 border-dashed"
                >
                  {entry.category}
                </Badge>
              )}
            </div>
          </div>

          {/* Points + Trend */}
          <div className="flex-shrink-0 text-right">
            <div className="text-2xl font-extrabold text-primary">
              {entry.points.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">points</div>
            {entry.trend && (
              <div className="flex items-center justify-end mt-1">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-xs text-green-500">+{entry.trend}</span>
              </div>
            )}
          </div>
        </div>

        {/* Extra Stats */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{entry.eventsCount}</span> events
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">
              {entry.membersCount || entry.participants}
            </span>{' '}
            {type === 'society' ? 'members' : 'participants'}
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">{entry.rating}</span> rating
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default LeaderboardCard
