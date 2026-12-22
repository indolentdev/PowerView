using PowerView.Model;

namespace PowerView.Service.EventHub
{
    public interface IHub : IDisposable
    {
        void Signal(IList<Reading> liveReadings);

        void SignalImports();
    }
}
