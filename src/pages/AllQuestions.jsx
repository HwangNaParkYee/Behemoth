import { useMemo } from 'react';
import { articlesApi, errorMessage } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Button, Chip, EmptyState, Loading, PageTitle, SearchField } from '../components/ui';
import { FILTERS, filterArticles, matchArticle, sortArticles } from '../features/board/board';
import ListToolbar from '../features/board/ListToolbar';
import QuestionList from '../features/board/QuestionList';
import { useListParams } from '../features/board/useListParams';
import { useProblemIndex } from '../features/problems/useProblemIndex';
import LoginGate from '../features/problems/LoginGate';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const shorten = (text, max = 24) => (text.length > max ? `${text.slice(0, max)}…` : text);

function NoMatch({ query, filter, onClearQuery }) {
  if (query) {
    return (
      <EmptyState
        art="search"
        title={`‘${shorten(query)}’에 맞는 질문이 없어요`}
        action={
          <Button variant="outline" pill size="sm" onClick={onClearQuery}>
            검색어 지우기
          </Button>
        }
      >
        제목, 작성자, 문제 제목이나 번호(#12)로 찾을 수 있어요.
      </EmptyState>
    );
  }
  if (filter === 'mine') {
    return (
      <EmptyState
        art="empty"
        title="아직 쓴 질문이 없어요"
        action={
          <Button variant="outline" pill size="sm" to="/questions/new">
            질문하기
          </Button>
        }
      >
        풀다가 막힌 문제가 있으면 물어보세요.
      </EmptyState>
    );
  }
  return (
    <EmptyState art="done" title="답을 기다리는 질문이 없어요">
      모든 질문에 댓글이 하나 이상 달렸어요.
    </EmptyState>
  );
}

function Board({ username }) {
  const { data, error, reload } = useApi(() => articlesApi.list(), []);
  const { byId } = useProblemIndex();
  const [{ q, filter, sort, page }, update] = useListParams();

  const visible = useMemo(() => {
    if (!data) return [];
    const matched = filterArticles(data, filter, username).filter((a) => matchArticle(a, byId.get(a.problemId), q));
    return sortArticles(matched, sort);
  }, [data, filter, username, q, byId, sort]);

  if (error && !data) {
    return (
      <EmptyState
        art="error"
        title="질문을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(error)}
      </EmptyState>
    );
  }
  if (!data) return <Loading label="질문을 불러오는 중이에요" />;
  if (!data.length) {
    return (
      <EmptyState art="empty" title="아직 올라온 질문이 없어요" action={<Button to="/questions/new">질문하기</Button>}>
        문제를 풀다 막히면 첫 질문을 남겨 보세요.
      </EmptyState>
    );
  }

  return (
    <div className="mt-10 sm:mt-12">
      <SearchField
        value={q}
        onChange={(value) => update({ q: value })}
        onSubmit={() => document.activeElement?.blur()}
        placeholder="제목, 작성자, 문제 번호로 찾아보세요"
      />
      <div role="group" aria-label="질문 거르기" className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Chip key={f.value} selected={filter === f.value} onClick={() => update({ filter: f.value })}>
            {f.label}
          </Chip>
        ))}
      </div>
      <QuestionList
        className="mt-10"
        toolbar={<ListToolbar label={q.trim() ? '검색 결과' : '질문'} count={visible.length} sort={sort} onSort={(value) => update({ sort: value })} />}
        articles={visible}
        problemsById={byId}
        page={page}
        onPageChange={(next) => update({ page: next })}
        empty={<NoMatch query={q.trim()} filter={filter} onClearQuery={() => update({ q: '' })} />}
      />
    </div>
  );
}

export default function AllQuestions() {
  useTitle('질문');
  const { user, status } = useAuth();

  return (
    <Container className="py-12 sm:py-16">
      <PageTitle
        title="Questions"
        aside={
          status === 'authenticated' && (
            <Button to="/questions/new" pill>
              질문하기
            </Button>
          )
        }
      >
        문제를 풀다 막힌 곳을 묻고,{' '}
        <br className="sm:hidden" />
        아는 건 답해 주는 곳이에요.
      </PageTitle>
      {status === 'loading' && <Loading />}
      {status === 'guest' && (
        <LoginGate title="로그인하면 질문을 볼 수 있어요" className="mt-8">
          질문과 댓글은 로그인한 사람에게만 보여요.
        </LoginGate>
      )}
      {status === 'authenticated' && <Board username={user.username} />}
    </Container>
  );
}
