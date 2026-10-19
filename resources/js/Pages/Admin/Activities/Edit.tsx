import ActivitiesForm from './Create'

type Props = Parameters<typeof ActivitiesForm>[0]

export default function ActivitiesEdit(props: Props) {
    return <ActivitiesForm {...props} />
}


