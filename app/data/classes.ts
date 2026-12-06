export type GymClass = {
  id: string
  title: string
  trainer: string
  time: string
  spots: number
  level: 'beginner' | 'intermediate' | 'advanced'
}
export const classes: GymClass[] = [ 
    {
        id:'1',
        title:'Бег',
        trainer:'Иван Иванов',
        time:'600',
        spots:10,
        level:'beginner'
    },
    {
        id:'2',
        title:'Йога',
        trainer:'Иван Иванов',
        time:'1000',
        spots:5,
        level:'intermediate'
    },
    {
        id:'3',
        title:'Кроссфит',
        trainer:'Иван Иванов',
        time:'12000',
        spots:3,
        level:'beginner'
    },
    {
        id:'4',
        title:'Пилатес',
        trainer:'Иван Иванов',
        time:'4200',
        spots:15,
        level:'intermediate'
    },
    {
        id:'5',
        title:'Кроссфит',
        trainer:'Иван Иванов',
        time:'5000',
        spots:5,
        level:'intermediate'
    },
    {
        id:'6',
        title:'Йога',
        trainer:'Иван Иванов',
        time:'10000',
        spots:55,
        level:'advanced'
    },
 ]