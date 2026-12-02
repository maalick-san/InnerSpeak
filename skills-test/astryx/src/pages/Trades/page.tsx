// Scaffolded from the Astryx `table` page template (astryx template table --type page),
// then adapted: the frame (Layout / LayoutHeader / LayoutContent), the sortable
// Table, the row overflow menu and the confirm dialog are the template's; the
// status badge, the summary cards and the "To do" chips were added.

import {useState} from 'react';
import {
  Layout,
  LayoutContent,
  LayoutHeader,
  VStack,
  HStack,
  StackItem,
} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Card} from '@astryxdesign/core/Card';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Token} from '@astryxdesign/core/Token';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Icon} from '@astryxdesign/core/Icon';
import {MoreMenu} from '@astryxdesign/core/MoreMenu';
import {AlertDialog} from '@astryxdesign/core/AlertDialog';
import {useToast} from '@astryxdesign/core/Toast';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {
  Table,
  useTableSortable,
  useTableSortableState,
  proportional,
  pixel,
} from '@astryxdesign/core/Table';
import type {TableColumn} from '@astryxdesign/core/Table';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
import {
  ChartBarIcon,
  PencilIcon as EditIcon,
  PhotoIcon,
  PlusIcon,
  TrashIcon as DeleteIcon,
} from '@heroicons/react/24/outline';

// Types
type Side = 'Short' | 'Long';
type Outcome = 'target' | 'stopped' | 'session-end';

interface TradeRow extends Record<string, unknown> {
  id: string;
  date: string;
  dateISO: string;
  side: Side;
  entry: number;
  stop: number;
  resultR: number;
  outcome: Outcome;
  todo: string[];
}

const OUTCOME_LABEL: Record<Outcome, string> = {
  target: 'Hit target',
  stopped: 'Stopped out',
  'session-end': 'Closed at session end',
};

const OUTCOME_DOT_VARIANT: Record<Outcome, 'success' | 'error' | 'neutral'> = {
  target: 'success',
  stopped: 'error',
  'session-end': 'neutral',
};

const initialTrades: TradeRow[] = [
  {
    id: '1',
    date: '29 Sep',
    dateISO: '2025-09-29',
    side: 'Short',
    entry: 30669.5,
    stop: 30727.5,
    resultR: 1.5,
    outcome: 'target',
    todo: [],
  },
  {
    id: '2',
    date: '5 Oct',
    dateISO: '2025-10-05',
    side: 'Short',
    entry: 31160.0,
    stop: 31231.5,
    resultR: -1.0,
    outcome: 'stopped',
    todo: ['Review loss'],
  },
  {
    id: '3',
    date: '15 Oct',
    dateISO: '2025-10-15',
    side: 'Long',
    entry: 29784.25,
    stop: 29682.25,
    resultR: -1.0,
    outcome: 'stopped',
    todo: ['Review loss'],
  },
  {
    id: '4',
    date: '29 Oct',
    dateISO: '2025-10-29',
    side: 'Long',
    entry: 29611.25,
    stop: 29403.0,
    resultR: -0.36,
    outcome: 'session-end',
    todo: ['Decide size', 'Check exit rule'],
  },
  {
    id: '5',
    date: '11 Nov',
    dateISO: '2025-11-11',
    side: 'Short',
    entry: 28363.0,
    stop: 28428.0,
    resultR: 1.5,
    outcome: 'target',
    todo: [],
  },
];

// Evaluation rules for the sample account, in R (risk units).
const PROFIT_TARGET_R = 6;
const MAX_DRAWDOWN_R = 4;

const priceFormat = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: false,
});

function formatR(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '−' : '';
  return `${sign}${Math.abs(value).toFixed(2)}R`;
}

function tradeLabel(trade: TradeRow): string {
  return `${trade.date} ${trade.side.toLowerCase()}`;
}

// Comparators for the columns whose display value does not sort correctly as
// text. Every comparator sorts ascending; the table flips it for descending.
const comparators = {
  date: (a: TradeRow, b: TradeRow) => a.dateISO.localeCompare(b.dateISO),
  resultR: (a: TradeRow, b: TradeRow) => a.resultR - b.resultR,
};

export default function TradesPage() {
  const [trades, setTrades] = useState<TradeRow[]>(initialTrades);
  // Id waiting on the delete confirmation; null while the dialog is closed.
  const [pendingRemoval, setPendingRemoval] = useState<string | null>(null);
  // Kept while the dialog closes, so its heading stays through the animation.
  const [removalTitle, setRemovalTitle] = useState('');
  const showToast = useToast();
  // Responsive contract: below 720px the table drops Side, Entry, Stop and
  // Outcome as columns and folds them into the first and the Result cell, so
  // Result, To do and the row menu stay on screen without sideways scrolling.
  const isNarrow = useMediaQuery('(max-width: 720px)');

  const {sortedData, sortConfig} = useTableSortableState<TradeRow>({
    data: trades,
    defaultSort: [{sortKey: 'date', direction: 'ascending'}],
    comparators,
  });
  const sortablePlugin = useTableSortable<TradeRow>(sortConfig);

  // Summary figures, derived from the rows so they stay true when one is deleted.
  const byDate = [...trades].sort(comparators.date);
  const netR = byDate.reduce((sum, trade) => sum + trade.resultR, 0);
  let peakR = 0;
  let runningR = 0;
  for (const trade of byDate) {
    runningR += trade.resultR;
    peakR = Math.max(peakR, runningR);
  }
  const drawdownUsedR = peakR - netR;
  const drawdownRoomR = MAX_DRAWDOWN_R - drawdownUsedR;
  const latest = byDate[byDate.length - 1];
  const openTodos = trades.reduce((sum, trade) => sum + trade.todo.length, 0);

  const completeTodo = (tradeId: string, todo: string) => {
    // The chip is about to leave the page: hand keyboard focus to the row's
    // menu button first, so it is not dropped back to the top of the document.
    document
      .querySelector<HTMLElement>(`[data-trade-menu="${tradeId}"]`)
      ?.focus();
    setTrades(prev =>
      prev.map(trade =>
        trade.id === tradeId
          ? {...trade, todo: trade.todo.filter(item => item !== todo)}
          : trade,
      ),
    );
    showToast({
      body: `Marked "${todo}" as done`,
      uniqueID: `todo-${tradeId}-${todo}`,
    });
  };

  const confirmRemoval = () => {
    if (pendingRemoval === null) {
      return;
    }
    setTrades(prev => prev.filter(trade => trade.id !== pendingRemoval));
    setPendingRemoval(null);
  };

  const todoColumn: TableColumn<TradeRow> = {
    key: 'todo',
    header: 'To do',
    width: proportional(1.4),
    renderCell: trade =>
      trade.todo.length === 0 ? (
        <Text type="supporting" color="secondary">
          No action
        </Text>
      ) : (
        <HStack gap={2} wrap="wrap" vAlign="center">
          {trade.todo.map(todo => (
            <Token
              key={todo}
              label={todo}
              size="sm"
              color="orange"
              description={`To do for the ${tradeLabel(trade)}. Activate to mark as done.`}
              onClick={() => completeTodo(trade.id, todo)}
            />
          ))}
        </HStack>
      ),
  };
  const actionsColumn: TableColumn<TradeRow> = {
    key: 'actions',
    header: <VisuallyHidden>Actions</VisuallyHidden>,
    width: pixel(56),
    renderCell: trade => (
      <MoreMenu
        data-trade-menu={trade.id}
        label={`Actions for the ${tradeLabel(trade)}`}
        size="sm"
        alignment="end"
        items={[
          {
            label: 'Edit notes',
            icon: EditIcon,
            onClick: () =>
              // Demo only: replace this toast with the notes editor.
              showToast({
                body: `Demo: notes for the ${tradeLabel(trade)} would open here`,
                uniqueID: `notes-${trade.id}`,
              }),
          },
          {
            label: 'Attach chart screenshot',
            icon: PhotoIcon,
            onClick: () =>
              // Demo only: replace this toast with the upload flow.
              showToast({
                body: `Demo: a file picker for the ${tradeLabel(trade)} would open here`,
                uniqueID: `chart-${trade.id}`,
              }),
          },
          {
            label: 'Open replay',
            icon: ChartBarIcon,
            onClick: () =>
              // Demo only: replace this toast with the replay view.
              showToast({
                body: `Demo: the replay of the ${tradeLabel(trade)} would open here`,
                uniqueID: `replay-${trade.id}`,
              }),
          },
          {type: 'divider' as const},
          {
            label: 'Delete trade',
            icon: DeleteIcon,
            variant: 'destructive' as const,
            onClick: () => {
              setRemovalTitle(`Delete the ${tradeLabel(trade)}?`);
              setPendingRemoval(trade.id);
            },
          },
        ]}
      />
    ),
  };

  const wideColumns: TableColumn<TradeRow>[] = [
    {
      key: 'date',
      header: 'Date',
      width: pixel(96),
      sortable: true,
      renderCell: trade => (
        <Text type="body" textWrap="nowrap">
          {trade.date}
        </Text>
      ),
    },
    {
      key: 'side',
      header: 'Side',
      width: pixel(80),
      renderCell: trade => <Text type="body">{trade.side}</Text>,
    },
    {
      key: 'entry',
      header: 'Entry',
      width: pixel(112),
      align: 'end',
      renderCell: trade => (
        <Text type="body" hasTabularNumbers>
          {priceFormat.format(trade.entry)}
        </Text>
      ),
    },
    {
      key: 'stop',
      header: 'Stop',
      width: pixel(112),
      align: 'end',
      renderCell: trade => (
        <Text type="body" color="secondary" hasTabularNumbers>
          {priceFormat.format(trade.stop)}
        </Text>
      ),
    },
    {
      key: 'resultR',
      header: 'Result',
      width: pixel(104),
      align: 'end',
      sortable: true,
      renderCell: trade => (
        <Text type="body" weight="semibold" hasTabularNumbers>
          {formatR(trade.resultR)}
        </Text>
      ),
    },
    {
      key: 'outcome',
      header: 'Outcome',
      width: proportional(1),
      renderCell: trade => (
        <HStack gap={2} vAlign="center">
          <StatusDot
            variant={OUTCOME_DOT_VARIANT[trade.outcome]}
            label={OUTCOME_LABEL[trade.outcome]}
          />
          <Text type="body">{OUTCOME_LABEL[trade.outcome]}</Text>
        </HStack>
      ),
    },
    todoColumn,
    actionsColumn,
  ];

  const narrowColumns: TableColumn<TradeRow>[] = [
    {
      key: 'date',
      header: 'Trade',
      width: proportional(1.2),
      sortable: true,
      renderCell: trade => (
        <VStack gap={0.5}>
          <Text type="body" textWrap="nowrap">
            {`${trade.date} · ${trade.side}`}
          </Text>
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {`${priceFormat.format(trade.entry)}, stop ${priceFormat.format(trade.stop)}`}
          </Text>
        </VStack>
      ),
    },
    {
      key: 'resultR',
      header: 'Result',
      width: pixel(88),
      align: 'end',
      sortable: true,
      renderCell: trade => (
        <HStack gap={1.5} vAlign="center" hAlign="end">
          <StatusDot
            variant={OUTCOME_DOT_VARIANT[trade.outcome]}
            label={OUTCOME_LABEL[trade.outcome]}
          />
          <Text type="body" weight="semibold" hasTabularNumbers>
            {formatR(trade.resultR)}
          </Text>
        </HStack>
      ),
    },
    {...todoColumn, width: proportional(1)},
    {...actionsColumn, width: pixel(40)},
  ];

  const columns = isNarrow ? narrowColumns : wideColumns;

  return (
    <>
      <Layout
        height="fill"
        header={
          <LayoutHeader hasDivider padding={4}>
            <HStack wrap="wrap" gap={3} vAlign="center">
              <StackItem size="fill">
                <VStack gap={1}>
                  <HStack wrap="wrap" gap={3} vAlign="center">
                    <Heading level={1}>Kestrel</Heading>
                    <Badge variant="success" label="Evaluation active" />
                  </HStack>
                  <Text type="supporting" color="secondary">
                    Trading journal · Phase 1 evaluation account
                  </Text>
                </VStack>
              </StackItem>
              <Button
                label="Log trade"
                variant="primary"
                size="lg"
                icon={<Icon icon={PlusIcon} />}
                onClick={() =>
                  // Demo only: replace this toast with the trade form.
                  showToast({
                    body: 'Demo: the trade form would open here',
                    uniqueID: 'log-trade',
                  })
                }
              />
            </HStack>
          </LayoutHeader>
        }
        content={
          <LayoutContent padding={4}>
            <VStack gap={4}>
              <Grid columns={{minWidth: 240, max: 3}} gap={4}>
                <Card>
                  <VStack gap={2}>
                    <Text type="label" color="secondary" as="h2">
                      This week
                    </Text>
                    <Text type="display-3" hasTabularNumbers>
                      {latest ? formatR(latest.resultR) : formatR(0)}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {latest
                        ? `1 trade · ${OUTCOME_LABEL[latest.outcome].toLowerCase()} on ${latest.date}`
                        : 'No trades logged'}
                    </Text>
                  </VStack>
                </Card>
                <Card>
                  <VStack gap={2}>
                    <Text type="label" color="secondary" as="h2">
                      Profit target
                    </Text>
                    <Text type="display-3" hasTabularNumbers>
                      {formatR(netR)}
                    </Text>
                    <ProgressBar
                      label={`Progress to the ${formatR(PROFIT_TARGET_R)} target`}
                      value={Math.max(0, netR)}
                      max={PROFIT_TARGET_R}
                      hasValueLabel
                      formatValueLabel={(value, max) =>
                        `${Math.round((value / max) * 100)}%`
                      }
                    />
                  </VStack>
                </Card>
                <Card>
                  <VStack gap={2}>
                    <Text type="label" color="secondary" as="h2">
                      Drawdown room
                    </Text>
                    <Text type="display-3" hasTabularNumbers>
                      {`${drawdownRoomR.toFixed(2)}R`}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {`${drawdownUsedR.toFixed(2)}R used of the ${MAX_DRAWDOWN_R.toFixed(2)}R trailing limit`}
                    </Text>
                  </VStack>
                </Card>
              </Grid>
              <VStack gap={2}>
                <HStack wrap="wrap" gap={3} vAlign="center">
                  <StackItem size="fill">
                    <Heading level={2}>Trades</Heading>
                  </StackItem>
                  <Text type="supporting" color="secondary">
                    {`${trades.length} trades · ${openTodos} to do`}
                  </Text>
                </HStack>
                <Table<TradeRow>
                  data={sortedData}
                  columns={columns}
                  idKey="id"
                  density="balanced"
                  dividers="rows"
                  hasHover
                  plugins={{sortable: sortablePlugin}}
                />
              </VStack>
            </VStack>
          </LayoutContent>
        }
      />
      <AlertDialog
        isOpen={pendingRemoval !== null}
        onOpenChange={isOpen => {
          if (!isOpen) {
            setPendingRemoval(null);
          }
        }}
        title={removalTitle}
        description="The trade and its notes are removed from the journal. The summary cards update to match."
        actionLabel="Delete"
        onAction={confirmRemoval}
      />
    </>
  );
}
