import { Title } from 'rizzui'
import Spinner from '@/components/ui/spinner';

const LoadingScreen = () =>
(
  <div className="grid h-full min-h-[128px] flex-grow place-content-center items-center justify-center bg-[#00000010]">
    <Spinner size="xl" />
    <Title as="h6" className="-me-2 mt-4 font-medium text-gray-500">
      Loading...
    </Title>
  </div>
)

export default LoadingScreen