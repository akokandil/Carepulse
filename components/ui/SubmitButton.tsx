import { Button } from '@base-ui/react/button'
import { LoaderCircle } from 'lucide-react'
import React from 'react'

interface Buttonprops {
    isLoading: boolean,
    className?: string,
    children: React.ReactNode,
}

const SubmitButton = ({ isLoading, className, children }: Buttonprops) => {
  return (
    <Button type='submit' disabled={isLoading} className={className ??
        'shad-primary-btn'} >
        {isLoading ? (
            <span className="flex items-center gap-2">
                <LoaderCircle className="size-5 animate-spin" />
                Loading...
            </span>
        ) : children}
    </Button>
  )
}

export default SubmitButton
