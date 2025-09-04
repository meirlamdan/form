import { Card } from '@mui/material'

export default function Analytics ({ analytics = {} }) {
  return (
    <Card className='analytics' variant='outlined' sx={{ m: 2 }}>
      <div className='analytics-item'>
        <div className='title'>users-count</div>
        <div className='value'>{analytics.count}</div>
      </div>
      <div className='analytics-item'>
        <div className='title'>average-age</div>
        <div className='value'>{Math.round(analytics.avgAge, 2)}</div>
      </div>
      <div className='analytics-item'>
        <div className='title'>gender-count</div>
        <div className='gender-count'>
          {analytics?.genderCount.map(gender => (
            <div key={gender.gender}>
              {gender.gender}: <span>{gender.count}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
