import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Modal from '../ui/Modal.jsx';

const UPCOMING_FEATURES = [
  {
    icon: 'mic',
    title: 'Topper Interviews',
    text: 'Candid breakdowns of how rankers handled full-length mocks, revision cycles, and exam-day pressure.',
  },
  {
    icon: 'phone',
    title: 'Book a 1:1 Topper Call',
    text: 'Sit down one-on-one with a GATE topper to review your attempt history and fix your prep strategy.',
  },
];

export default function Gate2027TeaserModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="md"
      title="Coming after GATE 2027"
      description="Two new ways to learn beyond the test bank — unlocking once GATE 2027 wraps up."
      footer={
        <Button onClick={onClose} size="sm">
          Back to practice
        </Button>
      }
    >
      <div className="space-y-3">
        {UPCOMING_FEATURES.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3.5 rounded-xl border border-ink-200 bg-ink-50/70 p-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-primary-700 ring-1 ring-ink-200">
              <Icon name={item.icon} className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-ink-900">{item.title}</h3>
                <Badge tone="primary" className="gap-1">
                  <Icon name="lock" className="size-3" />
                  After GATE 2027
                </Badge>
              </div>
              <p className="mt-1 text-sm leading-6 text-ink-600">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
