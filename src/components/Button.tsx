import { ButtonHTMLAttributes } from "react";
import { cva } from 'class-variance-authority'
 

const classes = cva('border  h-12 rounded-full px-6 font-medium  inline-flex items-center justify-center ',{
        variants:{
            variant:{
                primary:'bg-lime-400 text-neutral-950 border-lime-400',
                secondary:'border-white bg-transparent'
            },
            size:{
                sm:'h-10 px-4 text-sm',
                md:'h-12 px-6',
                lg:'h-14 px-8 text-lg'
            }
    },
}
)
export default function Button(props: {variant : "primary"|"secondary"; size?:"sm"} & ButtonHTMLAttributes<HTMLButtonElement>) {
    const { variant, className,size, ...otherProps} = props;
    return (
       
       <button 
        className={classes({
        variant: variant,
        className: className,
        size:size

       
    })}
    {
        ...otherProps
    }/>
);
}