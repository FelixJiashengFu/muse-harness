"""Cover the public SDK defaults and independent legacy routes."""
from deepseek_harness import DeepSeekHarnessConfig


def test_default_route():
    c = DeepSeekHarnessConfig()
    assert (c.provider, c.model, c.reasoning_effort) == ("meta", "muse-ember-1.1", "max")


def test_alternate_route_does_not_inherit_effort():
    c = DeepSeekHarnessConfig(provider="test-provider", model="test-model")
    assert (c.provider, c.model, c.reasoning_effort) == ("test-provider", "test-model", None)


def test_preserve_explicit_model_and_effort():
    c = DeepSeekHarnessConfig(model="muse-ember-1.1", reasoning_effort="high")
    assert c.reasoning_effort == "high"
    assert DeepSeekHarnessConfig(model="deepseek-flash").provider == "deepseek-official"
    assert DeepSeekHarnessConfig(provider="deepseek-official", model="deepseek-v4-flash").model == "deepseek-v4-flash"


def test_explicit_legacy_parameters_are_scoped_to_the_original_provider():
    c = DeepSeekHarnessConfig(api_key="fixture", base_url="http://127.0.0.1:9")
    assert (c.provider, c.model) == ("deepseek-official", "deepseek-flash")
    assert c.reasoning_effort is None
