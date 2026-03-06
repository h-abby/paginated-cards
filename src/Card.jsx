import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red , grey} from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
const ExpandMore = styled((props)=> {
    const {expand,  ...other} = props;
    return <IconButton {...other}/>
})(({theme})=> ({
  marginTop: '3px',
  padding:'3px',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
        props: ({expand})=> !expand,
        style: {
            transform: 'rotate(0deg)',
        } 
    },
    {
        props: ({expand})=> !!expand,
        style: {
            transform: 'rotate(180deg)'
        }
    }
  ]
}))

export default function RecipeCard({name,ingredients,instructions,image}) {
    const [expand, setExpand] = React.useState(false);
    const handleExpand = ()=> {
        setExpand(!expand)
    }

    return (
        <Card sx={{maxWidth: 345}}>
            <CardHeader
             avatar={
                <Avatar sx={{bgcolor: grey[600]}} >
                    {name.slice(0,1).toUpperCase()}
                </Avatar>
             }
             action={
                <IconButton>
                    <MoreVertIcon/>
                </IconButton>
             }
             title={name}
             subheader='Mars 5, 2026'
             />
            <CardMedia
             component='img'
             height='194'
             image={image}
             alt='recipe dish'
             />
             <CardContent>
                <div className='ingredients'>
                   {ingredients.map((item,idx)=> {
                    return <span >{item}</span>
                   })}
                </div>
             </CardContent>
             <CardActions disableSpacing>
               <IconButton>
                <FavoriteIcon/>
               </IconButton>
               <IconButton >
                <ShareIcon/>
               </IconButton>
               <div style={{marginLeft:'auto',fontSize:'16px',display:'flex',alignItems:'center',color:'#757575'}}>
               <span >Instructions</span>
               <ExpandMore
                expand={expand}
                onClick={handleExpand}
                disableRipple
                >
                 <ExpandMoreIcon/>
               </ExpandMore>
               </div>
             </CardActions>
             <Collapse in={expand} timeout='auto' unmountOnExit>
               <CardContent>
                  {instructions.map((item,idx)=> {
                    return <Typography variant='body2' sx={{color: 'text.secondary'}} key={idx}>
                        {item}
                    </Typography>
                  })}
               </CardContent>
             </Collapse>

              
             
        </Card>
         
    )
}